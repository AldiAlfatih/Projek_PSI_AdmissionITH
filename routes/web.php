<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [\App\Http\Controllers\DashboardController::class, 'index'])->name('dashboard');

    Route::prefix('exam')->group(function () {
        Route::get('instructions', function () {
            return Inertia::render('exam/instructions');
        })->name('exam.instructions');
        
        // Removed unsecured 'test' route. Use 'start' instead.
    });

    Route::get('/biodata', [\App\Http\Controllers\BiodataController::class, 'index'])->name('biodata.index');
    Route::post('/biodata', [\App\Http\Controllers\BiodataController::class, 'store'])->name('biodata.store');
    
    // Selection Path & Payment
    Route::get('/selection', [\App\Http\Controllers\SelectionController::class, 'index'])->name('selection.index');
    Route::post('/selection', [\App\Http\Controllers\SelectionController::class, 'select'])->name('selection.select');
    Route::get('/payment', [\App\Http\Controllers\SelectionController::class, 'payment'])->name('selection.payment');
    
    // Manual Payment Confirmation
    Route::post('/payment/confirm', [\App\Http\Controllers\PaymentController::class, 'confirmPayment'])->name('payment.confirm');
    
    // Prodi Selection
    Route::get('/selection/prodi', [\App\Http\Controllers\SelectionController::class, 'prodi'])->name('selection.prodi');
    Route::post('/selection/prodi', [\App\Http\Controllers\SelectionController::class, 'saveProdi'])->name('selection.save_prodi');
    
    // Exam Mode Selection
    Route::get('/exam/mode', [\App\Http\Controllers\ExamController::class, 'selectMode'])->name('exam.select_mode');
    Route::post('/exam/mode', [\App\Http\Controllers\ExamController::class, 'saveMode'])->name('exam.save_mode');
    
    // Phase 3A: Exam Execution & Tracking
    Route::get('/exam/start', [\App\Http\Controllers\ExamController::class, 'startExam'])->name('exam.start');
    Route::post('/exam/submit', [\App\Http\Controllers\ExamController::class, 'submitExam'])->name('exam.submit');

    // Exam Schedule Management (Operator)
    Route::get('/exam-schedules', [\App\Http\Controllers\ExamScheduleController::class, 'index'])->name('exam-schedules.index');
    Route::post('/exam-schedules', [\App\Http\Controllers\ExamScheduleController::class, 'store'])->name('exam-schedules.store');
    Route::put('/exam-schedules/{schedule}', [\App\Http\Controllers\ExamScheduleController::class, 'update'])->name('exam-schedules.update');
    Route::post('/exam-schedules/{schedule}/toggle', [\App\Http\Controllers\ExamScheduleController::class, 'toggleActive'])->name('exam-schedules.toggle');
    Route::delete('/exam-schedules/{schedule}', [\App\Http\Controllers\ExamScheduleController::class, 'destroy'])->name('exam-schedules.destroy');
    Route::get('/exam-schedules/{schedule}/participants', [\App\Http\Controllers\ExamScheduleController::class, 'showParticipants'])->name('exam-schedules.participants');

    // Operator Verification Pages (Dedicated)
    Route::get('/operator/biodata', [\App\Http\Controllers\Operator\BiodataVerificationController::class, 'index'])->name('operator.biodata');
    Route::get('/operator/payment', [\App\Http\Controllers\Operator\PaymentVerificationController::class, 'index'])->name('operator.payment');

    // Operator Actions
    Route::post('/biodata/{id}/verify', [\App\Http\Controllers\BiodataController::class, 'verify'])->name('biodata.verify');
    Route::post('/biodata/{id}/reject', [\App\Http\Controllers\BiodataController::class, 'reject'])->name('biodata.reject');
    Route::post('/payment/{id}/verify', [\App\Http\Controllers\PaymentController::class, 'verifyPayment'])->name('payment.verify');

    // Phase 2: Operator Exam Results
    Route::get('/operator/exam-results', [\App\Http\Controllers\ExamResultController::class, 'index'])->name('exam-results.index');
    Route::get('/operator/exam-results/{schedule}', [\App\Http\Controllers\ExamResultController::class, 'show'])->name('exam-results.show');
    Route::put('/operator/exam-results/{biodata}', [\App\Http\Controllers\ExamResultController::class, 'update'])->name('exam-results.update');
    Route::post('/operator/exam-results/publish/{biodata}', [\App\Http\Controllers\ExamResultController::class, 'publish'])->name('exam-results.publish');
    Route::post('/operator/exam-results/bulk-publish/{schedule}', [\App\Http\Controllers\ExamResultController::class, 'bulkPublish'])->name('exam-results.bulk-publish');

    // Phase 2: Participant Announcement & Re-registration
    Route::get('/announcement', [\App\Http\Controllers\AnnouncementController::class, 'index'])->name('announcement');
    Route::get('/re-registration', [\App\Http\Controllers\ReRegistrationController::class, 'index'])->name('re-registration');
    Route::post('/re-registration', [\App\Http\Controllers\ReRegistrationController::class, 'store']);
});

require __DIR__.'/settings.php';
