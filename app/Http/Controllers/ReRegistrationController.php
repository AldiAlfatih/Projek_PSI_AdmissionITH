<?php

namespace App\Http\Controllers;

use App\Models\Biodata;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ReRegistrationController extends Controller
{
    /**
     * Show re-registration form
     */
    public function index()
    {
        $user = Auth::user();
        $biodata = Biodata::where('user_id', $user->id)->firstOrFail();

        // Check if passed
        if ($biodata->exam_status !== 'passed') {
            return redirect()->route('dashboard')->with('error', 'Anda tidak memiliki akses ke halaman daftar ulang.');
        }

        return Inertia::render('ReRegistration/Index', [
            'biodata' => $biodata
        ]);
    }

    /**
     * Submit re-registration
     */
    public function store(Request $request)
    {
        $user = Auth::user();
        $biodata = Biodata::where('user_id', $user->id)->firstOrFail();

        if ($biodata->exam_status !== 'passed') {
            return redirect()->route('dashboard')->with('error', 'Akses ditolak.');
        }

        $biodata->update([
            're_registration_status' => 'completed',
            're_registration_completed_at' => now(),
        ]);

        return redirect()->route('dashboard')->with('success', 'Daftar ulang berhasil! Silakan cek email untuk informasi selanjutnya.');
    }
}
