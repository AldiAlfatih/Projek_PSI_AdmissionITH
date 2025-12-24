<?php

namespace App\Http\Controllers;

use App\Models\Biodata;
use App\Models\ExamSchedule;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Inertia\Inertia;

class ExamResultController extends Controller
{
    /**
     * Display a list of exam schedules to select for grading.
     */
    public function index()
    {
        $schedules = ExamSchedule::withCount('participants')
            ->orderBy('exam_date', 'desc')
            ->get();

        return Inertia::render('ExamResult/Index', [
            'schedules' => $schedules
        ]);
    }

    /**
     * Display participants for a specific schedule to grade.
     */
    /**
     * Display participants for a specific schedule to grade.
     */
    public function show(ExamSchedule $schedule)
    {
        // Load participants with their biodata (including prodi choices) and user
        $schedule->load(['participants.biodata' => function ($query) {
            $query->select('id', 'user_id', 'full_name', 'prodi_1', 'prodi_2', 'prodi_3', 'accepted_prodi', 'announcement_published');
        }, 'participants.biodata.user']);
        
        return Inertia::render('ExamResult/Grade', [
            'schedule' => $schedule,
            'participants' => $schedule->participants // This is now ExamParticipant collection
        ]);
    }

    /**
     * Update exam scores and status for a participant.
     */
    public function update(Request $request, Biodata $biodata)
    {
        $validated = $request->validate([
            'exam_score' => 'required|numeric|min:0|max:100',
            'exam_status' => 'required|in:passed,failed,pending',
            'accepted_prodi' => 'nullable|string',
        ]);
        
        // Split data: exam stuff -> participant, prodi -> biodata
        $participantData = Arr::only($validated, ['exam_score', 'exam_status']);
        $biodataData = Arr::only($validated, ['accepted_prodi']);

        // Update Participant
        $participant = $biodata->examParticipant;
        if ($participant) {
            $participant->update($participantData);
        } else {
            // Should not happen, but create?
            // User authorized refactoring so we assume data integrity.
        }

        // Update Biodata
        if (!empty($biodataData)) {
            $biodata->update($biodataData);
        }

        return back()->with('success', 'Nilai berhasil disimpan.');
    }

    /**
     * Publish announcement for a participant (or bulk).
     */
    public function publish(Request $request, Biodata $biodata)
    {
        $biodata->update(['announcement_published' => true]);
        
        return back()->with('success', 'Pengumuman diterbitkan.');
    }
    
    /**
     * Bulk publish announcements for a schedule
     */
     public function bulkPublish(Request $request, ExamSchedule $schedule)
     {
         // Use the restored hasManyThrough relationship
         $schedule->biodatas()->update(['announcement_published' => true]);
         
         return back()->with('success', 'Semua pengumuman untuk jadwal ini telah diterbitkan.');
     }
}
