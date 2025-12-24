<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Biodata extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'nisn',
        'nik',
        'full_name',
        'gender',
        'place_of_birth',
        'date_of_birth',
        'phone',
        'address',
        'school_origin',
        'npsn',
        'school_major',
        'graduation_year',
        'father_name',
        'father_occupation',
        'mother_name',
        'mother_occupation',
        'parent_phone',
        'parent_income',
        'pas_foto_path',
        'ktp_kk_path',
        'ijazah_skl_path',
        'status',
        'selection_type',
        'payment_status',
        'prodi_1',
        'prodi_2',
        // Payment fields
        'payment_order_id',
        'payment_amount',
        'payment_unique_code',
        'payment_snap_token',
        'payment_paid_at',
        'payment_proof_path',
        // Exam fields moved to ExamParticipant
        'announcement_published',
        're_registration_status',
        'rejection_reason'
    ];

    protected $casts = [
        'date_of_birth' => 'date',
        're_registration_completed_at' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function examParticipant()
    {
        return $this->hasOne(ExamParticipant::class, 'biodata_id', 'id');
    }

    // Deprecated but keeping for reference if needed (removed from DB)
    /*
    public function examSchedule()
    {
        return $this->belongsTo(\App\Models\ExamSchedule::class, 'exam_schedule_id');
    }
    */
}
