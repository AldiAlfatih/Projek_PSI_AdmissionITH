<?php

namespace App\Http\Controllers;

use App\Models\Biodata;
use App\Models\ExamSchedule;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;

class ExamController extends Controller
{
    /**
     * Show exam mode selection page (online/offline)
     */
    public function selectMode()
    {
        $user = Auth::user();
        $biodata = Biodata::where('user_id', $user->id)->firstOrFail();

        // Check if payment is confirmed
        if ($biodata->payment_status !== 'paid') {
            return redirect()->route('dashboard')->with('error', 'Selesaikan pembayaran terlebih dahulu.');
        }

        // Check if prodi selected
        if (!$biodata->prodi_1) {
            return redirect()->route('selection.prodi')->with('error', 'Pilih program studi terlebih dahulu.');
        }

        return inertia('exam/SelectMode', [
            'biodata' => $biodata
        ]);
    }

    public function saveMode(Request $request)
    {
        try {
            // Validate input
            $validated = $request->validate([
                'exam_mode' => 'required|in:online,offline'
            ]);

            $user = Auth::user();
            $biodata = Biodata::where('user_id', $user->id)->firstOrFail();

            Log::info('SaveMode started', [
                'user_id' => $user->id,
                'biodata_id' => $biodata->id,
                'mode' => $validated['exam_mode']
            ]);

            // Find available exam schedules for the selected mode
            $availableSchedules = ExamSchedule::where('is_active', true)
                ->where('mode', $validated['exam_mode'])
                ->whereRaw('registered_count < capacity')
                ->orderBy('exam_date', 'asc')
                ->get();

            Log::info('Found schedules', ['count' => $availableSchedules->count()]);

            if ($availableSchedules->isEmpty()) {
                Log::warning('No schedules available for mode: ' . $validated['exam_mode']);
                return redirect()->back()->with('error', 'Maaf, belum ada jadwal ujian ' . $validated['exam_mode'] . ' yang tersedia atau semua kelas sudah penuh.');
            }

            // Randomly pick one schedule
            $selectedSchedule = $availableSchedules->random();

            Log::info('Selected schedule', [
                'schedule_id' => $selectedSchedule->id,
                'title' => $selectedSchedule->title
            ]);

            // Check if participant already exists
            $existingParticipant = \App\Models\ExamParticipant::where('biodata_id', $biodata->id)->first();
            
            if ($existingParticipant) {
                // Update existing record
                $existingParticipant->update([
                    'exam_mode' => $validated['exam_mode'],
                    'exam_schedule_id' => $selectedSchedule->id,
                    'exam_status' => 'pending'
                ]);
                Log::info('Updated existing participant', ['participant_id' => $existingParticipant->id]);
            } else {
            // Generate unique exam number
            $examNumber = 'ITH-2025-' . str_pad(\App\Models\ExamParticipant::count() + 1, 4, '0', STR_PAD_LEFT);
            
            // Create new participant
            $newParticipant = \App\Models\ExamParticipant::create([
                'biodata_id' => $biodata->id,
                'exam_mode' => $validated['exam_mode'],
                'exam_schedule_id' => $selectedSchedule->id,
                'exam_number' => $examNumber,
                'exam_status' => 'pending'
            ]);
            Log::info('Created new participant', [
                'participant_id' => $newParticipant->id,
                'exam_number' => $examNumber
            ]);
        }
            // Increment registered count
            $selectedSchedule->increment('registered_count');
            Log::info('Incremented schedule count', ['schedule_id' => $selectedSchedule->id]);

            return redirect()->route('dashboard')->with('success', 'Mode ujian berhasil dipilih! Anda telah terdaftar di kelas: ' . $selectedSchedule->title);

        } catch (\Exception $e) {
            Log::error('SaveMode error', [
                'message' => $e->getMessage(),
                'file' => $e->getFile(),
                'line' => $e->getLine()
            ]);
            return redirect()->back()->with('error', 'Terjadi kesalahan saat menyimpan pilihan: ' . $e->getMessage());
        }
    }

    /**
     * Start exam (track start time)
     */
    public function startExam()
    {
        $user = Auth::user();
        $biodata = Biodata::where('user_id', $user->id)->with('examParticipant')->firstOrFail();
        $participant = $biodata->examParticipant;

        // Fallback: If no participant record (should exist from saveMode), try to create from legacy data
        if (!$participant) {
             // Retrieve legacy data if available?
             // Since we didn't drop columns, we CAN read them from raw DB but they are not in model fillable.
             // We'll require saveMode to be run or logic above.
        }
        
        if (!$participant) {
            return redirect()->route('dashboard')->with('error', 'Anda belum memilih jadwal ujian.');
        }

        // Check if already completed
        if ($participant->exam_completed_at) {
            return redirect()->route('dashboard')->with('error', 'Anda sudah menyelesaikan ujian.');
        }

        // Set start time if not set
        if (!$participant->exam_started_at) {
            $participant->update(['exam_started_at' => now()]);
        }

        return inertia('exam/test', [
            // Pass participant data if needed, or minimal
             'exam_end_time' => $participant->exam_started_at->addMinutes(90)->toIso8601String(),
             'participant' => $participant,
             'biodata' => $biodata // Pass biodata for name etc
        ]);
    }

    /**
     * Submit exam and auto-save results
     */
    public function submitExam(Request $request)
    {
        Log::info('Submitting exam for user: ' . Auth::id(), $request->all());

        try {
            $request->validate([
                'answers' => 'required|array',
                'score' => 'required|integer|min:0|max:100'
            ]);

            $user = Auth::user();
            $biodata = Biodata::where('user_id', $user->id)->with('examParticipant')->firstOrFail();
            $participant = $biodata->examParticipant;

            if (!$participant) {
                 return redirect()->route('dashboard')->with('error', 'Data peserta ujian tidak ditemukan.');
            }

            // Check if already completed
            if ($participant->exam_completed_at) {
                Log::warning('Exam already completed for user: ' . $user->id);
                return redirect()->route('dashboard')->with('error', 'Anda sudah menyelesaikan ujian.');
            }

            // Calculate duration
            $startTime = $participant->exam_started_at ? strtotime($participant->exam_started_at) : strtotime(now());
            $endTime = strtotime(now());
            $durationMinutes = round(($endTime - $startTime) / 60);

            // Auto-save results
            $score = $request->score;
            
            Log::info('Saving exam results', [
                'score' => $score, 
                'duration' => $durationMinutes,
                'status' => $score >= 65 ? 'passed' : 'failed'
            ]);

            $participant->update([
                'exam_completed_at' => now(),
                'exam_duration_minutes' => $durationMinutes,
                'exam_score' => $score,
                'exam_status' => $score >= 65 ? 'passed' : 'failed',
                'answers' => $request->answers,
            ]);
            
            // Sync acceptance status to biodata
            if ($score >= 65) {
                $biodata->update(['accepted_prodi' => $biodata->prodi_1]);
            }

            return redirect()->route('dashboard')->with('success', 'Ujian berhasil diselesaikan! Nilai Anda: ' . $score);
            
        } catch (\Exception $e) {
            Log::error('Error submitting exam: ' . $e->getMessage());
            return redirect()->back()->with('error', 'Terjadi kesalahan saat menyimpan ujian. Silakan coba lagi.');
        }
    }
}
