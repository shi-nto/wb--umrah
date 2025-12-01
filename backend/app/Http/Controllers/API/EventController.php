<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Resources\EventResource;
use App\Models\Event;
use Illuminate\Http\Request;

class EventController extends Controller
{
    public function index(Request $request)
    {
        $events = Event::when($request->search, fn ($q) => $q->where('name', 'like', "%{$request->search}%"))
            ->paginate(15);

        return EventResource::collection($events);
    }

    public function show(Event $event)
    {
        return new EventResource($event);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'code' => 'required|string|max:255|unique:events,code',
            'name' => 'required|string|max:255',
            'date' => 'required|date',
            'location' => 'nullable|string|max:255',
            'depart_date' => 'nullable|date',
            'return_date' => 'nullable|date',
            'depart_city' => 'nullable|string|max:255',
            'destinations' => 'nullable|string',
            'description' => 'nullable|string',
        ]);

        $event = Event::create($data);

        return new EventResource($event);
    }

    public function update(Request $request, Event $event)
    {
        $data = $request->validate([
            'code' => 'sometimes|required|string|max:255|unique:events,code,' . $event->id,
            'name' => 'sometimes|required|string|max:255',
            'date' => 'sometimes|required|date',
            'location' => 'nullable|string|max:255',
            'depart_date' => 'nullable|date',
            'return_date' => 'nullable|date',
            'depart_city' => 'nullable|string|max:255',
            'destinations' => 'nullable|string',
            'description' => 'nullable|string',
        ]);

        $event->update($data);

        return new EventResource($event);
    }

    public function destroy(Event $event)
    {
        $event->delete();

        return response()->json(['message' => 'Event deleted'], 200);
    }
}
