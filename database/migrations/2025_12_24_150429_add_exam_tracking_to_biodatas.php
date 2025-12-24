<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('biodatas', function (Blueprint $table) {
            $table->timestamp('exam_started_at')->nullable()->after('exam_schedule_id');
            $table->timestamp('exam_completed_at')->nullable()->after('exam_started_at');
            $table->integer('exam_duration_minutes')->nullable()->after('exam_completed_at');
        });
    }

    public function down(): void
    {
        Schema::table('biodatas', function (Blueprint $table) {
            $table->dropColumn(['exam_started_at', 'exam_completed_at', 'exam_duration_minutes']);
        });
    }
};
