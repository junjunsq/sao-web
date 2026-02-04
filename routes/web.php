<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    if (auth()->check()) {
        return redirect()->route('sao.dashboard');
    }
    return Inertia::render('sao-welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return redirect()->route('sao.dashboard');
    })->name('dashboard');
});

require __DIR__.'/settings.php';
require __DIR__.'/sao.php';
