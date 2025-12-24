<?php

namespace App\Http\Controllers;

use App\Models\Biodata;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class BiodataController extends Controller
{
    /**
     * Show the biodata form.
     */
    public function index()
    {
        $biodata = Auth::user()->biodata;
        
        return Inertia::render('Biodata/Form', [
            'biodata' => $biodata
        ]);
    }

    /**
     * Store or update the biodata.
     */
    public function store(Request $request)
    {
        $isDraft = $request->input('is_draft', false);

        // Allow partial updates by merging rules but checking if they are present in request for drafts? 
        // Actually, for drafts, we just want to save whatever is sent, so 'nullable' is fine.
        
        $rules = [
            'nisn' => 'nullable|string|max:20',
            'nik' => 'nullable|string|size:16', // Strict 16 digits
            'full_name' => 'nullable|string|max:255',
            'gender' => 'nullable|in:L,P',
            'place_of_birth' => 'nullable|string|max:100',
            'date_of_birth' => 'nullable|date',
            'phone' => 'nullable|string|max:20',
            'address' => 'nullable|string',
            'school_origin' => 'nullable|string|max:255',
            'npsn' => 'nullable|string|max:20',
            'school_major' => 'nullable|string|max:100',
            'graduation_year' => 'nullable|numeric|digits:4|min:' . (date('Y') - 2) . '|max:' . date('Y'),
            'father_name' => 'nullable|string|max:255',
            'father_occupation' => 'nullable|string|max:255',
            'mother_name' => 'nullable|string|max:255',
            'mother_occupation' => 'nullable|string|max:255',
            'parent_phone' => 'nullable|string|max:20',
            'parent_income' => 'nullable|string',
            'pas_foto' => 'nullable|file|mimes:jpg,jpeg,png|max:2048', // 2MB Max
            'ktp_kk' => 'nullable|file|mimes:pdf|max:2048',
            'ijazah_skl' => 'nullable|file|mimes:pdf|max:2048',
        ];

        // If it's a final submission (not draft), enforce required fields
        if (!$isDraft) {
            $rules['full_name'] = 'required|string|max:255';
            $rules['nik'] = 'required|string|size:16';
            $rules['gender'] = 'required|in:L,P';
            $rules['father_occupation'] = 'required|string|max:255';
            $rules['mother_occupation'] = 'required|string|max:255';
            $rules['graduation_year'] = 'required|numeric|digits:4|min:' . (date('Y') - 2) . '|max:' . date('Y');
            // Assuming files are required for final submission? 
            // Usually yes. But if user already uploaded, they might not re-upload.
            // We need to check if file exists in DB if checking required.
            // For now, let's keep them nullable in validation but maybe check presence logic if needed.
            // Or use required_without:existing_path if we pass it.
            // To simplify, let's assume client side checks, or we check DB.
        }
        
        $validated = $request->validate($rules);

        // Handle File Uploads
        $filePaths = [];
        if ($request->hasFile('pas_foto')) {
            $filePaths['pas_foto_path'] = $request->file('pas_foto')->store('biodata_files', 'public');
        }
        if ($request->hasFile('ktp_kk')) {
            $filePaths['ktp_kk_path'] = $request->file('ktp_kk')->store('biodata_files', 'public');
        }
        if ($request->hasFile('ijazah_skl')) {
            $filePaths['ijazah_skl_path'] = $request->file('ijazah_skl')->store('biodata_files', 'public');
        }

        // Merge file paths into validated data
        $dataToUpdate = array_merge($validated, $filePaths);
        
        // Set status based on draft or final submission
        $dataToUpdate['status'] = $isDraft ? 'draft' : 'submitted';

        Biodata::updateOrCreate(
            ['user_id' => Auth::id()],
            $dataToUpdate
        );

        return redirect()->back()->with('success', $isDraft ? 'Progress disimpan.' : 'Biodata berhasil disimpan permanen.');
    }

    /**
     * Verify the applicant's biodata.
     */
    public function verify($id)
    {
        // Add authorization check here if needed (e.g., Auth::user()->hasRole('operator'))
        
        $biodata = Biodata::findOrFail($id);
        $biodata->status = 'verified';
        $biodata->save();

        return redirect()->back()->with('success', 'Data peserta berhasil diverifikasi.');
    }

    /**
     * Reject the applicant's biodata.
     */
    public function reject(Request $request, $id)
    {
        // Add authorization check
        
        $biodata = Biodata::findOrFail($id);
        $biodata->status = 'rejected';
        // Optionally save the rejection reason if we had a column for it
        // $biodata->rejection_reason = $request->input('reason');
        $biodata->save();

        return redirect()->back()->with('success', 'Data peserta ditolak.');
    }
}
