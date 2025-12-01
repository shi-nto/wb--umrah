<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Resources\PackageResource;
use App\Models\Package;
use Illuminate\Http\Request;

class PackageController extends Controller
{
    public function index(Request $request)
    {
        $packages = Package::with(['agent', 'event'])
            ->when($request->search, fn ($q) => $q->where('type_pack', 'like', "%{$request->search}%"))
            ->paginate(15);

        return PackageResource::collection($packages);
    }

    public function show(Package $package)
    {
        // Use withTrashed to include soft-deleted associations
        $package->load([
            'agent', 
            'event', 
            'packageHotels' => function ($q) { $q->withTrashed(); },
            'packageHotels.hotel',
            'packageTransports' => function ($q) { $q->withTrashed(); },
            'packageTransports.transport',
            'packageRooms' => function ($q) { $q->withTrashed(); },
            'packageRooms.room.hotel'
        ]);
        return new PackageResource($package);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'type_pack' => 'required|string|max:255',
            'category' => 'nullable|string|max:255',
            'programme' => 'nullable|string',
            'agent_id' => 'nullable|exists:users,id',
            'event_id' => 'nullable|exists:events,id',
        ]);

        $package = Package::create($data);

        return new PackageResource($package);
    }

    public function update(Request $request, Package $package)
    {
        $data = $request->validate([
            'type_pack' => 'sometimes|required|string|max:255',
            'category' => 'nullable|string|max:255',
            'programme' => 'nullable|string',
            'agent_id' => 'nullable|exists:users,id',
            'event_id' => 'nullable|exists:events,id',
        ]);

        $package->update($data);

        return new PackageResource($package);
    }

    public function destroy(Package $package)
    {
        $package->delete();

        return response()->json(['message' => 'Package deleted'], 200);
    }
}
