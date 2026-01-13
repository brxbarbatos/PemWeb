<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PegawaiController;

Route::get('/', [PegawaiController::class,'index']);

Route::post('/store', [PegawaiController::class,'store']);
Route::post('/update/{id}', [PegawaiController::class,'edit']);
Route::get('/delete/{id}', [PegawaiController::class,'delete']);
