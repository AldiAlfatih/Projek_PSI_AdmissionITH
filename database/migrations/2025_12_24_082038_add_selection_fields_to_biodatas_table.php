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
            $table->enum('selection_type', ['mandiri', 'snbp', 'snbt'])->nullable()->after('user_id');
            $table->enum('payment_status', ['unpaid', 'paid'])->default('unpaid')->after('selection_type');
            $table->string('prodi_1')->nullable()->after('payment_status');
            $table->string('prodi_2')->nullable()->after('prodi_1');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('biodatas', function (Blueprint $table) {
            //
        });
    }
};
