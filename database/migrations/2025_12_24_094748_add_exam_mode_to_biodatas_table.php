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
            $table->enum('exam_mode', ['online', 'offline'])->nullable()->comment('Exam mode preference');
            $table->text('exam_schedule')->nullable()->comment('Exam schedule details (JSON or text)');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('biodatas', function (Blueprint $table) {
            $table->dropColumn(['exam_mode', 'exam_schedule']);
        });
    }
};
