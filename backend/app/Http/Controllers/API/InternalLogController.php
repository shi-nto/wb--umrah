<?php

namespace App\Http\Controllers\API;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use App\Http\Controllers\Controller;

class InternalLogController extends Controller
{
    /**
     * Store a frontend log message into laravel.log
     */
    public function store(Request $request)
    {
        $message = $request->input('message', 'frontend-log');
        $context = $request->input('context', []);

        // Use the logger to write an info entry
        Log::info($message, (array) $context);

        return response()->json(['status' => 'logged']);
    }
}
