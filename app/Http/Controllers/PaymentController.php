<?php

namespace App\Http\Controllers;

use App\Models\Biodata;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;

class PaymentController extends Controller
{
    /**
     * Manual payment confirmation (participant submits with proof)
     * Status becomes 'pending' waiting for operator verification
     */
    public function confirmPayment(Request $request)
    {
        $request->validate([
            'payment_proof' => 'required|file|mimes:jpg,jpeg,png,pdf|max:2048'
        ]);

        $user = Auth::user();
        $biodata = Biodata::where('user_id', $user->id)->firstOrFail();

        // Store payment proof
        $path = $request->file('payment_proof')->store('payment_proofs', 'public');

        // Mark as pending verification (not auto-paid)
        $biodata->update([
            'payment_status' => 'pending',
            'payment_proof_path' => $path,
        ]);

        Log::info('Payment Submitted for Verification', [
            'user_id' => $user->id,
            'biodata_id' => $biodata->id,
            'proof_path' => $path,
        ]);

        return redirect()->route('dashboard')->with('success', 'Konfirmasi pembayaran diterima. Menunggu verifikasi operator.');
    }

    /**
     * Generate unique exam number (ITH-2025-XXXX)
     */
    private function generateExamNumber()
    {
        $year = date('Y');
        $lastNumber = Biodata::whereNotNull('exam_number')
            ->where('exam_number', 'like', "ITH-{$year}-%")
            ->count();

        $nextNumber = str_pad($lastNumber + 1, 4, '0', STR_PAD_LEFT);
        
        return "ITH-{$year}-{$nextNumber}";
    }

    /**
     * Operator verifies payment (manual confirmation)
     */
    public function verifyPayment($id)
    {
        $biodata = Biodata::findOrFail($id);

        // Generate exam number if not exists
        if (!$biodata->exam_number) {
            $examNumber = $this->generateExamNumber();
            
            $biodata->update([
                'payment_status' => 'paid',
                'payment_paid_at' => now(),
                'exam_number' => $examNumber,
            ]);
        } else {
            $biodata->update([
                'payment_status' => 'paid',
                'payment_paid_at' => now(),
            ]);
        }

        return redirect()->back()->with('success', 'Pembayaran berhasil diverifikasi!');
    }
}
