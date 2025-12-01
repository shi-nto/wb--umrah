<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Transport;
use Illuminate\Http\Request;

class TransportController extends Controller
{
    public function index(Request $request)
    {
        $transports = Transport::when($request->search, fn ($q) => $q->where('type', 'like', "%{$request->search}%"))
            ->when($request->status, fn ($q) => $q->where('status', $request->status))
            ->paginate(15);

        \Log::info('Transport index called', [
            'search' => $request->search,
            'status' => $request->status,
            'count' => $transports->count(),
            'total' => $transports->total()
        ]);

        return response()->json($transports);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'type' => 'required|string|max:255',
            'provider' => 'required|string|max:255',
            'depart_city' => 'required|string|max:255',
            'arrive_city' => 'required|string|max:255',
            'depart_date' => 'required|date',
            'arrive_date' => 'required|date|after:depart_date',
            'status' => 'required|in:Available,Booked,Cancelled',
            'reference' => 'required|string|max:255|unique:transports',
            'price' => 'required|numeric|min:0',
        ]);

        $transport = Transport::create($data);

        return response()->json($transport, 201);
    }

    public function show(Transport $transport)
    {
        \Log::info('Transport show called', [
            'transport_id' => $transport->id,
            'transport_data' => $transport->toArray()
        ]);
        return response()->json($transport);
    }

    public function update(Request $request, Transport $transport)
    {
        $data = $request->validate([
            'type' => 'sometimes|required|string|max:255',
            'provider' => 'sometimes|required|string|max:255',
            'depart_city' => 'sometimes|required|string|max:255',
            'arrive_city' => 'sometimes|required|string|max:255',
            'depart_date' => 'sometimes|required|date',
            'arrive_date' => 'sometimes|required|date|after:depart_date',
            'status' => 'sometimes|required|in:Available,Booked,Cancelled',
            'reference' => 'sometimes|required|string|max:255|unique:transports,reference,' . $transport->id,
            'price' => 'sometimes|required|numeric|min:0',
        ]);

        $transport->update($data);

        return response()->json($transport);
    }

    public function destroy(Transport $transport)
    {
        $transport->delete();

        return response()->json(['message' => 'Transport deleted'], 200);
    }
}
