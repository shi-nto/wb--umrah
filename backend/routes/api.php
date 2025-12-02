<?php

use App\Http\Controllers\API\AuthController;
use App\Http\Controllers\API\AlertController;
use App\Http\Controllers\API\EventController;
use App\Http\Controllers\API\HotelController;
use App\Http\Controllers\API\PackageController;
use App\Http\Controllers\API\PackageHotelController;
use App\Http\Controllers\API\PackageRoomController;
use App\Http\Controllers\API\PackageTransportController;
use App\Http\Controllers\API\InternalLogController;
use App\Http\Controllers\API\PassportInfoController;
use App\Http\Controllers\API\PilgrimController;
use App\Http\Controllers\API\RelationshipController;
use App\Http\Controllers\API\ReservationController;
use App\Http\Controllers\API\RoomController;
use App\Http\Controllers\API\TransportController;
use App\Http\Controllers\API\AgentController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    // Public auth endpoints
    Route::post('/auth/login', [AuthController::class, 'login']);
    Route::post('/auth/register', [AuthController::class, 'register']);

    // Public endpoints
    Route::get('/events', [EventController::class, 'index']);
    Route::get('/events/{event}', [EventController::class, 'show']);
    Route::get('/packages', [PackageController::class, 'index']);
    Route::get('/packages/{package}', [PackageController::class, 'show']);
    Route::get('/hotels', [HotelController::class, 'index']);
    Route::get('/hotels/{hotel}', [HotelController::class, 'show']);
    Route::get('/rooms', [RoomController::class, 'index']);
    Route::get('/rooms/{room}', [RoomController::class, 'show']);
    Route::get('/transports', [TransportController::class, 'index']);
    Route::get('/transports/{transport}', [TransportController::class, 'show']);

    // Protected endpoints
    Route::middleware('auth:sanctum')->group(function () {
        // Auth
        Route::post('/auth/logout', [AuthController::class, 'logout']);
        Route::get('/user', [AuthController::class, 'me']);
        Route::post('/auth/refresh', [AuthController::class, 'refresh']);

        // Pilgrims
        Route::apiResource('pilgrims', PilgrimController::class);

        // Relationships
        Route::apiResource('relationships', RelationshipController::class);

        // Alerts
        Route::apiResource('alerts', AlertController::class);

        // Passport Info
        Route::apiResource('passport-infos', PassportInfoController::class);

        // Users (Utilisateurs) - admin management
        Route::apiResource('users', App\Http\Controllers\API\UserController::class);

        // Agents
        Route::apiResource('agents', AgentController::class);

        // Reservations
        Route::apiResource('reservations', ReservationController::class);

        // Hotels, Rooms, Transports (full CRUD) - authenticated
        Route::apiResource('hotels', HotelController::class);
        Route::apiResource('rooms', RoomController::class);
        Route::apiResource('transports', TransportController::class);

        // Packages (create/update/delete) - authenticated
        Route::post('/packages', [PackageController::class, 'store']);
        Route::put('/packages/{package}', [PackageController::class, 'update']);
        Route::delete('/packages/{package}', [PackageController::class, 'destroy']);
        // Events (create/update/delete) - authenticated
        Route::post('/events', [EventController::class, 'store']);
        Route::put('/events/{event}', [EventController::class, 'update']);
        Route::delete('/events/{event}', [EventController::class, 'destroy']);

        // Package associations
        Route::post('/package-hotels', [PackageHotelController::class, 'store']);
        Route::delete('/package-hotels/{packageHotel}', [PackageHotelController::class, 'destroy']);
        Route::post('/package-transports', [PackageTransportController::class, 'store']);
        Route::delete('/package-transports/{packageTransport}', [PackageTransportController::class, 'destroy']);
        Route::post('/package-transports/unlink', [PackageTransportController::class, 'unlink']);
        Route::post('/package-rooms', [PackageRoomController::class, 'store']);
        Route::delete('/package-rooms/{packageRoom}', [PackageRoomController::class, 'destroy']);
        // Internal logging endpoint for frontend actions (writes to laravel.log)
        Route::post('/internal-logs', [InternalLogController::class, 'store']);
    });
});


