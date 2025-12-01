<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class AgentController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $perPage = (int) $request->get('per_page', 15);
        $search = $request->get('search', '');

        $query = User::where('role', 'agent');
        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'ilike', "%{$search}%")
                  ->orWhere('email', 'ilike', "%{$search}%");
            });
        }

        $agents = $query->paginate($perPage);

        // Map User fields to Agent format
        $agents->getCollection()->transform(function ($user) {
            return [
                'id' => $user->id,
                'nom' => $user->name,
                'telephone' => $user->telephone ?? $user->email,
                'created_at' => $user->created_at,
                'updated_at' => $user->updated_at,
            ];
        });

        return response()->json($agents);
    }

    public function show(User $agent): JsonResponse
    {
        // Ensure the user is an agent
        if ($agent->role !== 'agent') {
            return response()->json(['message' => 'User is not an agent'], 404);
        }

        // Map User fields to Agent format
        $agentData = [
            'id' => $agent->id,
            'nom' => $agent->name,
            'telephone' => $agent->telephone ?? $agent->email,
            'created_at' => $agent->created_at,
            'updated_at' => $agent->updated_at,
        ];

        return response()->json(['data' => $agentData]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:8',
        ]);

        $agent = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role' => 'agent',
        ]);

        return response()->json(['data' => $agent], 201);
    }

    public function update(Request $request, User $agent): JsonResponse
    {
        // Ensure the user is an agent
        if ($agent->role !== 'agent') {
            return response()->json(['message' => 'User is not an agent'], 404);
        }

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => ['required', 'email', Rule::unique('users')->ignore($agent->id)],
            'password' => 'nullable|string|min:8',
        ]);

        $agent->name = $validated['name'];
        $agent->email = $validated['email'];
        if (!empty($validated['password'])) {
            $agent->password = Hash::make($validated['password']);
        }
        $agent->save();

        return response()->json(['data' => $agent]);
    }

    public function destroy(User $agent): JsonResponse
    {
        // Ensure the user is an agent
        if ($agent->role !== 'agent') {
            return response()->json(['message' => 'User is not an agent'], 404);
        }

        $agent->delete();

        return response()->json(['message' => 'Agent deleted successfully']);
    }
}