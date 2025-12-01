<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\PackageTransport;
use Illuminate\Http\Request;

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
}
