<?php

use App\Http\Controllers\HomeController;
use App\Http\Controllers\TaxonController;
use App\Http\Controllers\TaxonSuggestionController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');

Route::get('/taxa/suggestions', [TaxonSuggestionController::class, 'index'])->name('taxa.suggestions');

Route::get('/taxa/{taxon}', [TaxonController::class, 'show'])->name('taxa.show')->whereNumber('taxon');

Route::fallback(fn () => abort(404));
