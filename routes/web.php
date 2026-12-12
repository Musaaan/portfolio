<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProjectController;
use App\Models\Project;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('home', [
        'featured' => Project::where('is_featured', true)->orderBy('sort_order')->get(),
    ]);
})->name('home');

Route::inertia('/about', 'about')->name('about');
Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

Route::get('/projects', [ProjectController::class, 'index'])->name('projects.index');
Route::get('/projects/{project:slug}', [ProjectController::class, 'show'])->name('projects.show');

require __DIR__.'/settings.php';
