<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ExamParticipant extends Model
{
    use \Illuminate\Database\Eloquent\Factories\HasFactory;

    protected $fillable = [
        'biodata_id',
        'exam_schedule_id',
        'exam_number',
        'exam_mode',
        'exam_started_at',
        'exam_completed_at',
        'exam_duration_minutes',
        'exam_score',
        'exam_status',
        'answers',
    ];

    protected $casts = [
        'exam_started_at' => 'datetime',
        'exam_completed_at' => 'datetime',
        'answers' => 'array',
    ];

    public function biodata()
    {
        return $this->belongsTo(Biodata::class);
    }

    public function examSchedule()
    {
        return $this->belongsTo(ExamSchedule::class);
    }
}
