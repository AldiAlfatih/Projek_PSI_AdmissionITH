<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Display the appropriate dashboard based on user role.
     */
    public function index(Request $request): Response
    {
        $user = $request->user();

        if ($user->hasRole('admin')) {
            return Inertia::render('Dashboard/Admin');
        }

        if ($user->hasRole('operator')) {
            $applicants = \App\Models\Biodata::with('user')
                ->whereIn('status', ['submitted', 'verified', 'rejected'])
                ->orderBy('updated_at', 'desc')
                ->get();
            
            // Calculate statistics
            $stats = [
                'total_applicants' => $applicants->count(),
                'verified' => $applicants->where('status', 'verified')->count(),
                'pending_verification' => $applicants->where('status', 'submitted')->count(),
                'rejected' => $applicants->where('status', 'rejected')->count(),
                'pending_payment' => $applicants->where('payment_status', 'pending')->count(),
                'paid' => $applicants->where('payment_status', 'paid')->count(),
                'online_exam' => $applicants->where('exam_mode', 'online')->count(),
                'offline_exam' => $applicants->where('exam_mode', 'offline')->count(),
            ];

            return Inertia::render('Dashboard/Operator', [
                'applicants' => $applicants,
                'stats' => $stats
            ]);
        }

        // Default to User/Peserta dashboard - load examParticipant and its schedule
        $biodata = \App\Models\Biodata::with('examParticipant.examSchedule')
            ->where('user_id', $user->id)
            ->first();

        if ($biodata && $biodata->examParticipant) {
             $biodata->setRelation('examSchedule', $biodata->examParticipant->examSchedule);
             $biodata->exam_completed_at = $biodata->examParticipant->exam_completed_at;
             $biodata->exam_started_at = $biodata->examParticipant->exam_started_at;
             $biodata->exam_status = $biodata->examParticipant->exam_status;
             $biodata->exam_mode = $biodata->examParticipant->exam_mode;
             $biodata->exam_schedule_id = $biodata->examParticipant->exam_schedule_id;
        }


        
        return Inertia::render('dashboard', [
            'biodata' => $biodata
        ]);
    }
}
