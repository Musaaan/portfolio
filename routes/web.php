<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProjectController;
use App\Models\Project;
use Inertia\Inertia;
use App\Http\Controllers\Admin\ProjectController as AdminProjectController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\Admin\ContactMessageController as AdminMessageController;
use App\Http\Controllers\HobbyController;
use App\Http\Controllers\Admin\FavoriteOperatorController as AdminOperatorController;use App\Http\Controllers\Admin\TekkenProfileController as AdminTekkenController;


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

Route::middleware(['auth', 'verified'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {
        Route::resource('projects', AdminProjectController::class)->except('show');
        Route::resource('messages', AdminMessageController::class)->only(['index', 'update', 'destroy']);
        Route::resource('operators', AdminOperatorController::class)->except('show');
        Route::get('tekken', [AdminTekkenController::class, 'edit'])->name('tekken.edit');
        Route::put('tekken', [AdminTekkenController::class, 'update'])->name('tekken.update');
    });

Route::get('/contact', [ContactController::class, 'show'])->name('contact');
Route::post('/contact', [ContactController::class, 'store'])
    ->middleware('throttle:5,10')
    ->name('contact.store');

Route::get('/hobbies', [HobbyController::class, 'index'])->name('hobbies');



require __DIR__.'/settings.php';
