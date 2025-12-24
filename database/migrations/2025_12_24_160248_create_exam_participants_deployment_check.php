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
        if (!Schema::hasTable('exam_participants')) {
            Schema::create('exam_participants', function (Blueprint $table) {
                $table->id();
                $table->unsignedBigInteger('biodata_id');
                $table->unsignedBigInteger('exam_schedule_id')->nullable();
                $table->string('exam_number')->nullable()->unique();
                $table->string('exam_mode')->nullable();
                
                $table->timestamp('exam_started_at')->nullable();
                $table->timestamp('exam_completed_at')->nullable();
                $table->integer('exam_duration_minutes')->nullable();
                $table->integer('exam_score')->nullable();
                $table->enum('exam_status', ['pending', 'passed', 'failed'])->default('pending');
                $table->json('answers')->nullable();
                
                $table->timestamps();
            });
        }
    }

    public function down(): void
    {
        // Don't drop on rollback to be safe or maybe yes? 
        // Schema::dropIfExists('exam_participants');
    }
};
