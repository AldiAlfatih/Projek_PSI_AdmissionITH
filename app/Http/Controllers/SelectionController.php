<?php

namespace App\Http\Controllers;

use App\Models\Biodata;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class SelectionController extends Controller
{
    /**
     * Show the selection page or redirect to dashboard/payment if already selected.
     */
    public function index()
    {
        $user = Auth::user();
        $biodata = Biodata::where('user_id', $user->id)->first();

        // If path already selected
        if ($biodata && $biodata->selection_type) {
            // Mandiri logic: if Mandiri and Unpaid, go to Payment
            if ($biodata->selection_type === 'mandiri' && $biodata->payment_status === 'unpaid') {
                return redirect()->route('selection.payment');
            }
            // Otherwise, go to dashboard
            return redirect()->route('dashboard');
        }

        return Inertia::render('Selection/Index'); // The 2 cards page
    }

    /**
     * Handle path selection.
     */
    public function select(Request $request)
    {
        $request->validate([
            'selection_type' => 'required|in:mandiri,snbp,snbt',
        ]);

        $user = Auth::user();
        
        Biodata::updateOrCreate(
            ['user_id' => $user->id],
            [
                'selection_type' => $request->selection_type,
                // If mandiri, payment is unpaid. If reg ulang, it's effectively "paid" or N/A
                'payment_status' => $request->selection_type === 'mandiri' ? 'unpaid' : 'paid',
            ]
        );

        // Always redirect to dashboard, not payment page
        return redirect()->route('dashboard')->with('success', 'Jalur seleksi berhasil dipilih!');
    }

    /**
     * Show Payment Page (Mandiri only).
     */
    public function payment()
    {
        $user = Auth::user();
        $biodata = Biodata::where('user_id', $user->id)->first();

        if (!$biodata || $biodata->selection_type !== 'mandiri') {
            return redirect()->route('selection.index');
        }

        // Allow viewing payment page even if already paid (to see status/receipt)
        return Inertia::render('Selection/Payment', [
            'biodata' => $biodata
        ]);
    }

    /**
     * Show Prodi Selection Page.
     * Enforces that Biodata must be "Complete" (all required fields filled).
     */
    public function prodi()
    {
        $user = Auth::user();
        $biodata = Biodata::where('user_id', $user->id)->firstOrFail();

        // 1. Check if Payment Valid (for Mandiri)
        if ($biodata->selection_type === 'mandiri' && $biodata->payment_status === 'unpaid') {
            return redirect()->route('selection.payment')->with('error', 'Selesaikan pembayaran terlebih dahulu.');
        }

        // 2. Check Completeness of Biodata
        if (!$this->isBiodataComplete($biodata)) {
            return redirect()->route('biodata.index')->with('error', 'Mohon lengkapi biodata Anda terlebih dahulu (Data Diri, Ortu, Sekolah, Dokumen).');
        }

        return Inertia::render('Selection/Prodi', [
            'biodata' => $biodata
        ]);
    }

    /**
     * Save Prodi Selection.
     */
    public function saveProdi(Request $request)
    {
        $request->validate([
            'prodi_1' => 'required|string',
            'prodi_2' => 'nullable|string|different:prodi_1',
        ]);

        $user = Auth::user();
        $biodata = Biodata::where('user_id', $user->id)->firstOrFail();

        $biodata->update([
            'prodi_1' => $request->prodi_1,
            'prodi_2' => $request->prodi_2,
        ]);

        return redirect()->route('dashboard')->with('success', 'Program Studi berhasil dipilih!');
    }

    /**
     * Helper to check completeness (matches frontend isFormValid logic roughly)
     */
    private function isBiodataComplete($biodata)
    {
        // Simple check of critical fields
        return $biodata->nik && $biodata->full_name && $biodata->gender && 
               $biodata->father_name && $biodata->mother_name &&
               $biodata->school_origin && $biodata->graduation_year &&
               $biodata->pas_foto_path && $biodata->ktp_kk_path && $biodata->ijazah_skl_path;
               // Note: This relies on the fact that we enforce these in BiodataController@store for final submission? 
               // Actually we allow draft. So we must check values here.
    }

    /**
     * Mock Payment Confirmation.
     */
    public function confirmPayment()
    {
        $user = Auth::user();
        $biodata = Biodata::where('user_id', $user->id)->firstOrFail();

        $biodata->update(['payment_status' => 'paid']);

        return redirect()->route('biodata.index')->with('success', 'Pembayaran Berhasil! Silakan lengkapi biodata.');
    }
}
