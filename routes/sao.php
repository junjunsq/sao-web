<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\{
    SAODashboardController,
    ClearanceController,
    DisciplinaryCaseController,
    OrganizationController,
    ActivityProposalController,
    StudentConcernController,
    CampusEventController,
    StudentDocumentController,
    AnnouncementController,
    ChatController
};

Route::middleware(['auth', 'verified'])->prefix('sao')->name('sao.')->group(function () {
    
    // SAO Dashboard
    Route::get('/dashboard', [SAODashboardController::class, 'index'])->name('dashboard');

    // Student Clearances
    Route::resource('clearances', ClearanceController::class);
    Route::post('clearances/{clearance}/approve', [ClearanceController::class, 'approve'])->name('clearances.approve');
    Route::put('clearance-requirements/{requirement}', [ClearanceController::class, 'updateRequirement'])->name('clearances.requirements.update');

    // Disciplinary Cases
    Route::resource('discipline', DisciplinaryCaseController::class)->except(['edit']);

    // Student Organizations
    Route::resource('organizations', OrganizationController::class);
    Route::post('organizations/{organization}/members', [OrganizationController::class, 'addMember'])->name('organizations.members.add');

    // Activity Proposals
    Route::resource('activities', ActivityProposalController::class);
    Route::post('activities/{proposal}/review', [ActivityProposalController::class, 'review'])->name('activities.review');

    // Student Concerns
    Route::resource('concerns', StudentConcernController::class);

    // Campus Events
    Route::resource('events', CampusEventController::class);
    Route::post('events/{event}/register', [CampusEventController::class, 'register'])->name('events.register');
    Route::post('events/{event}/attendance', [CampusEventController::class, 'markAttendance'])->name('events.attendance');

    // Student Documents
    Route::resource('documents', StudentDocumentController::class);
    Route::put('documents/{document}/status', [StudentDocumentController::class, 'updateStatus'])->name('documents.status');

    // Announcements
    Route::resource('announcements', AnnouncementController::class);

    // Chat/Messages
    Route::get('chat', [ChatController::class, 'index'])->name('chat.index');
    Route::get('chat/{chat}', [ChatController::class, 'show'])->name('chat.show');
    Route::post('chat', [ChatController::class, 'store'])->name('chat.store');
    Route::post('chat/{chat}/messages', [ChatController::class, 'sendMessage'])->name('chat.send');
    Route::get('chat/users/list', [ChatController::class, 'getUsers'])->name('chat.users');
});
