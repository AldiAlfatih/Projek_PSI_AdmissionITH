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
            $table->string('npsn')->nullable()->after('school_origin');
            $table->string('school_major')->nullable()->after('school_origin');
            $table->string('pas_foto_path')->nullable();
            $table->string('ktp_kk_path')->nullable();
            $table->string('ijazah_skl_path')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('biodatas', function (Blueprint $table) {
            $table->dropColumn(['npsn', 'school_major', 'pas_foto_path', 'ktp_kk_path', 'ijazah_skl_path']);
        });
    }
};
