<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\PackageRoom;
use Illuminate\Http\Request;

class PackageRoomController extends Controller
{
    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'package_id' => 'required|exists:packages,id',
            'room_id' => 'required|exists:rooms,id',
        ]);

        $packageRoom = PackageRoom::create($data);

        return response()->json($packageRoom, 201);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $packageRoom = PackageRoom::withTrashed()->findOrFail($id);
        $packageRoom->forceDelete();

        return response()->json(['message' => 'Deleted'], 200);
    }
}
