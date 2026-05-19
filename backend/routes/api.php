<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProductController;


Route::post('products/{product}', [ProductController::class, 'update']);

Route::apiResource('products', ProductController::class);
