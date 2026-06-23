<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\Buyer\MenuController as BuyerMenuController;
use App\Http\Controllers\Api\Seller\MenuController as SellerMenuController;
use App\Http\Controllers\Api\Seller\ModifierController as SellerModifierController;

// Area untuk buyer
Route::middleware([
    \App\Http\Middleware\CheckRole::class . ':buyer'
])->prefix('buyer')->group(function () {
    Route::get('/menus', [BuyerMenuController::class, 'index']);
    Route::get('/menus/{id}', [BuyerMenuController::class, 'show']);
});

// Area untuk seller
Route::middleware([
    \App\Http\Middleware\CheckRole::class . ':seller'
])->prefix('seller')->group(function () {
    Route::get('/menus', [SellerMenuController::class, 'index']);
    Route::get('/menus/{id}', [SellerMenuController::class, 'show']);
    Route::post('/menus', [SellerMenuController::class, 'store']);
    Route::put('/menus/{id}', [SellerMenuController::class, 'update']);
    Route::delete('/menus/{id}', [SellerMenuController::class, 'destroy']);

    // --- ROUTE MODIFIER (VARIASI) ---
    Route::get('/modifiers', [SellerModifierController::class, 'index']);
    Route::post('/modifiers', [SellerModifierController::class, 'store']);
    Route::put('/modifiers/{id}', [SellerModifierController::class, 'update']);
    Route::delete('/modifiers/{id}', [SellerModifierController::class, 'destroy']);
});