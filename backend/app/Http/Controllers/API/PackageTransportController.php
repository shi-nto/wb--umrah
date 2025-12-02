<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\PackageTransport;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class PackageTransportController extends Controller
{
    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'package_id' => 'required|exists:packages,id',
            'transport_id' => 'required|exists:transports,id',
        ]);

        $packageTransport = PackageTransport::create($data);

        return response()->json($packageTransport, 201);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $packageTransport = PackageTransport::withTrashed()->findOrFail($id);
        $packageTransport->forceDelete();

        return response()->json(['message' => 'Deleted'], 200);
    }

    /**
     * Unlink a transport from a package by package_id and transport_id
     */
    public function unlink(Request $request)
    {
        $data = $request->validate([
            'package_id' => 'required|exists:packages,id',
            'transport_id' => 'required|exists:transports,id',
        ]);

        $pt = PackageTransport::where('package_id', $data['package_id'])
            ->where('transport_id', $data['transport_id'])
            ->first();

        if (!$pt) {
            Log::info('PackageTransport unlink requested but not found', $data);
            return response()->json(['message' => 'Not found'], 404);
        }

        $pt->forceDelete();
        Log::info('PackageTransport unlinked via API', ['package_transport_id' => $pt->id] + $data);

        return response()->json(['message' => 'Unlinked'], 200);
    }
}
