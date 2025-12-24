<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('biodatas', function (Blueprint $table) {
            // Exam scoring
            $table->integer('exam_score')->nullable()->after('exam_schedule_id');
            $table->enum('exam_status', ['pending', 'passed', 'failed'])->default('pending')->after('exam_score');
            $table->string('accepted_prodi')->nullable()->after('exam_status');
            
            // Announcement control
            $table->boolean('announcement_published')->default(false)->after('accepted_prodi');
            
            // Re-registration
            $table->enum('re_registration_status', ['pending', 'completed'])->nullable()->after('announcement_published');
            $table->timestamp('re_registration_completed_at')->nullable()->after('re_registration_status');
        });
    }

    public function down(): void
    {
        Schema::table('biodatas', function (Blueprint $table) {
            $table->dropColumn([
                'exam_score',
                'exam_status',
                'accepted_prodi',
                'announcement_published',
                're_registration_status',
                're_registration_completed_at'
            ]);
        });
    }
};
