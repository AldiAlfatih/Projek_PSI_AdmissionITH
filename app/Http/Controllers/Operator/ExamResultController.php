<?php

namespace App\Http\Controllers\Operator;

use App\Http\Controllers\Controller;
use App\Models\Biodata;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ExamResultController extends Controller
{
    /**
     * Display list of participants with exam results
     */
    public function index(Request $request)
    {
        $query = Biodata::with('user')
            ->whereNotNull('exam_number'); // Only show participants who have taken exam

        // Filter by exam status
        if ($request->filled('exam_status') && $request->exam_status !== 'all') {
            $query->where('exam_status', $request->exam_status);
        }

        // Search
        if ($request->filled('search')) {
            $query->where(function ($q) use ($request) {
                $q->where('full_name', 'like', "%{$request->search}%")
                  ->orWhere('nik', 'like', "%{$request->search}%")
                  ->orWhere('exam_number', 'like', "%{$request->search}%");
            });
        }

        $participants = $query->orderBy('exam_number', 'asc')->paginate(15);

        return Inertia::render('Operator/ExamResults', [
            'participants' => $participants,
            'filters' => [
                'exam_status' => $request->exam_status ?? 'all',
                'search' => $request->search ?? '',
            ]
        ]);
    }

    /**
     * Update exam score and status
     */
    public function update(Request $request, $id)
    {
        $request->validate([
            'exam_score' => 'required|integer|min:0|max:100',
            'accepted_prodi' => 'required|string',
        ]);

        $biodata = Biodata::findOrFail($id);

        // Auto-determine pass/fail based on score (passing grade: 65)
        $examStatus = $request->exam_score >= 65 ? 'passed' : 'failed';

        $biodata->update([
            'exam_score' => $request->exam_score,
            'exam_status' => $examStatus,
            'accepted_prodi' => $request->accepted_prodi,
        ]);

        return redirect()->back()->with('success', 'Hasil ujian berhasil disimpan!');
    }

    /**
     * Publish announcement for all participants
     */
    public function publishAnnouncement()
    {
        Biodata::whereNotNull('exam_score')
            ->update(['announcement_published' => true]);

        return redirect()->back()->with('success', 'Pengumuman berhasil dipublish untuk semua peserta!');
    }

    /**
     * Unpublish announcement
     */
    public function unpublishAnnouncement()
    {
        Biodata::update(['announcement_published' => false]);

        return redirect()->back()->with('success', 'Pengumuman berhasil di-unpublish!');
    }
}
