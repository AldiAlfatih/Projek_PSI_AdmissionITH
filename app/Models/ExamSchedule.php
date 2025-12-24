<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ExamSchedule extends Model
{
    protected $fillable = [
        'title',
        'exam_date',
        'start_time',
        'end_time',
        'mode',
        'location',
        'capacity',
        'registered_count',
        'is_active',
        'notes',
        'created_by',
    ];

    protected $casts = [
        'exam_date' => 'date',
        'is_active' => 'boolean',
    ];

    /**
     * Get the operator who created this schedule
     */
    public function creator(): BelongsTo
    {
        return $this->belongsTo(\App\Models\User::class, 'created_by');
    }

    /**
     * Get participants assigned to this schedule
     */
    public function participants()
    {
        return $this->hasMany(\App\Models\ExamParticipant::class);
    }

    public function biodatas()
    {
         return $this->hasManyThrough(\App\Models\Biodata::class, \App\Models\ExamParticipant::class, 'exam_schedule_id', 'id', 'id', 'biodata_id');
    }
}
