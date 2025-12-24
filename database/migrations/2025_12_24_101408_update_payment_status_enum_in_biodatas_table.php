<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Update payment_status enum to include 'pending'
        DB::statement("ALTER TABLE `biodatas` MODIFY COLUMN `payment_status` ENUM('unpaid', 'pending', 'paid') DEFAULT 'unpaid'");
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Revert back to original enum
        DB::statement("ALTER TABLE `biodatas` MODIFY COLUMN `payment_status` ENUM('unpaid', 'paid') DEFAULT 'unpaid'");
    }
};
