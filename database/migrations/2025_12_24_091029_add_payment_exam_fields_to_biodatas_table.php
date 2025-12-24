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
            // Payment tracking
            $table->string('payment_order_id')->nullable()->unique()->comment('Midtrans order ID');
            $table->decimal('payment_amount', 10, 2)->nullable()->comment('Total amount to pay');
            $table->integer('payment_unique_code')->nullable()->comment('Unique code 001-999');
            $table->string('payment_snap_token')->nullable()->comment('Midtrans Snap token');
            $table->timestamp('payment_paid_at')->nullable()->comment('Payment completion time');
            
            // Exam access
            $table->string('exam_number')->nullable()->unique()->comment('Auto-generated after payment');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('biodatas', function (Blueprint $table) {
            $table->dropColumn([
                'payment_order_id',
                'payment_amount',
                'payment_unique_code',
                'payment_snap_token',
                'payment_paid_at',
                'exam_number',
            ]);
        });
    }
};
