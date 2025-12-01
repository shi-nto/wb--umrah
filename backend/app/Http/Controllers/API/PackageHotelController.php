<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\PackageHotel;
use Illuminate\Http\Request;

class PackageHotelController extends Controller
{
    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'package_id' => 'required|exists:packages,id',
            'hotel_id' => 'required|exists:hotels,id',
        ]);

        $packageHotel = PackageHotel::create($data);

        return response()->json($packageHotel, 201);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $packageHotel = PackageHotel::withTrashed()->findOrFail($id);
        $packageHotel->forceDelete();

        return response()->json(['message' => 'Deleted'], 200);
    }
}
