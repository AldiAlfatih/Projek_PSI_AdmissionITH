<?php

namespace App\Http\Controllers;

use App\Models\ExamSchedule;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ExamScheduleController extends Controller
{
    /**
     * Display a listing of exam schedules (Operator view)
     */
    public function index()
    {
        $schedules = ExamSchedule::with('creator')
            ->withCount(['participants' => function ($query) {
                $query->whereNotNull('exam_schedule_id');
            }])
            ->orderBy('exam_date', 'desc')
            ->orderBy('start_time', 'asc')
            ->get();

        return Inertia::render('ExamSchedule/Index', [
            'schedules' => $schedules
        ]);
    }

    /**
     * Store a newly created schedule
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'exam_date' => 'required|date|after_or_equal:today',
            'start_time' => 'required',
            'end_time' => 'required|after:start_time',
            'mode' => 'required|in:online,offline',
            'location' => 'nullable|string|max:255',
            'capacity' => 'required|integer|min:1',
            'notes' => 'nullable|string',
        ]);

        $validated['created_by'] = Auth::id();
        $validated['is_active'] = true;

        ExamSchedule::create($validated);

        return redirect()->back()->with('success', 'Jadwal ujian berhasil ditambahkan!');
    }

    /**
     * Update the specified schedule
     */
    public function update(Request $request, ExamSchedule $schedule)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'exam_date' => 'required|date',
            'start_time' => 'required',
            'end_time' => 'required|after:start_time',
            'mode' => 'required|in:online,offline',
            'location' => 'nullable|string|max:255',
            'capacity' => 'required|integer|min:1',
            'notes' => 'nullable|string',
        ]);

        $schedule->update($validated);

        return redirect()->back()->with('success', 'Jadwal ujian berhasil diperbarui!');
    }

    /**
     * Toggle schedule active status
     */
    public function toggleActive(ExamSchedule $schedule)
    {
        $schedule->update([
            'is_active' => !$schedule->is_active
        ]);

        $status = $schedule->is_active ? 'diaktifkan' : 'dinonaktifkan';
        return redirect()->back()->with('success', "Jadwal berhasil {$status}!");
    }

    /**
     * Remove the specified schedule
     */
    public function destroy(ExamSchedule $schedule)
    {
        // Check if any biodata is assigned to this schedule
        if ($schedule->participants()->count() > 0) {
            return redirect()->back()->with('error', 'Tidak dapat menghapus jadwal yang sudah memiliki peserta!');
        }

        $schedule->delete();

        return redirect()->back()->with('success', 'Jadwal berhasil dihapus!');
    }

    /**
     * Show participants registered in this schedule
     */
    public function showParticipants($id)
    {
        $schedule = ExamSchedule::with(['participants.biodata.user'])->findOrFail($id);
        
        // Load participants through ExamParticipant model
        $participants = $schedule->participants()
            ->with('biodata.user')
            ->orderBy('created_at', 'asc')
            ->get()
            ->map(function ($participant) {
                return [
                    'id' => $participant->biodata->id,
                    'user' => $participant->biodata->user,
                    'exam_number' => $participant->exam_number,
                    'exam_mode' => $participant->exam_mode,
                    'exam_status' => $participant->exam_status,
                    'exam_score' => $participant->exam_score,
                    'exam_started_at' => $participant->exam_started_at,
                    'exam_completed_at' => $participant->exam_completed_at,
                    'full_name' => $participant->biodata->full_name,
                ];
            });

        return Inertia::render('ExamSchedules/Participants', [
            'schedule' => $schedule,
            'participants' => $participants
        ]);
    }
}
