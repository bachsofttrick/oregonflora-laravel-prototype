<?php

use App\Http\Controllers\HomeController;
use App\Http\Controllers\TaxonController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');

Route::get('/taxa/{taxon}', [TaxonController::class, 'show'])->name('taxa.show')->whereNumber('taxon');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';

Route::fallback(fn () => abort(404));
