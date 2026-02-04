<?php

namespace App\Http\Controllers;

use App\Models\Chat;
use App\Models\Message;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ChatController extends Controller
{
    public function index(Request $request)
    {
        $chats = auth()->user()->chats()
            ->with(['users', 'latestMessage.user'])
            ->withCount(['messages as unread_count' => function ($query) {
                $query->where('user_id', '!=', auth()->id())
                    ->where('is_read', false);
            }])
            ->latest('updated_at')
            ->get();

        // Return JSON for AJAX requests
        if ($request->wantsJson() || $request->expectsJson()) {
            return response()->json([
                'chats' => $chats,
            ]);
        }

        return Inertia::render('sao/chat/index', [
            'chats' => $chats,
        ]);
    }

    public function show(Request $request, Chat $chat)
    {
        // Verify user has access to this chat
        if (!$chat->users->contains(auth()->id())) {
            abort(403, 'Unauthorized access to chat');
        }

        $messages = $chat->messages()
            ->with('user')
            ->orderBy('created_at', 'asc')
            ->get();

        // Mark messages as read
        $chat->messages()
            ->where('user_id', '!=', auth()->id())
            ->where('is_read', false)
            ->update(['is_read' => true]);

        // Return JSON for AJAX requests
        if ($request->wantsJson() || $request->expectsJson()) {
            return response()->json([
                'chat' => $chat->load(['users']),
                'messages' => $messages,
            ]);
        }

        return Inertia::render('sao/chat/show', [
            'chat' => $chat->load(['users']),
            'messages' => $messages,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'user_id' => 'required|exists:users,id',
        ]);

        // Check if chat already exists between these users
        $existingChat = Chat::where('is_group', false)
            ->whereHas('users', function ($query) use ($validated) {
                $query->where('user_id', $validated['user_id']);
            })
            ->whereHas('users', function ($query) {
                $query->where('user_id', auth()->id());
            })
            ->first();

        if ($existingChat) {
            // Return JSON for AJAX requests
            if ($request->wantsJson() || $request->expectsJson()) {
                return response()->json([
                    'chat' => $existingChat->load(['users']),
                ]);
            }
            return redirect()->route('sao.chat.show', $existingChat);
        }

        // Create new chat
        $chat = Chat::create([
            'is_group' => false,
            'created_by' => auth()->id(),
        ]);

        $chat->users()->attach([auth()->id(), $validated['user_id']]);

        // Return JSON for AJAX requests
        if ($request->wantsJson() || $request->expectsJson()) {
            return response()->json([
                'chat' => $chat->load(['users']),
            ]);
        }

        return redirect()->route('sao.chat.show', $chat);
    }

    public function sendMessage(Request $request, Chat $chat)
    {
        $validated = $request->validate([
            'message' => 'required|string|max:5000',
        ]);

        // Verify user has access to this chat
        if (!$chat->users->contains(auth()->id())) {
            abort(403, 'Unauthorized access to chat');
        }

        $message = $chat->messages()->create([
            'user_id' => auth()->id(),
            'message' => $validated['message'],
        ]);

        // Update chat timestamp
        $chat->touch();

        // Return JSON for AJAX requests
        if ($request->wantsJson() || $request->expectsJson()) {
            return response()->json([
                'message' => $message->load('user'),
            ]);
        }

        return back();
    }

    public function getUsers()
    {
        $users = User::where('id', '!=', auth()->id())
            ->select('id', 'name', 'email', 'role')
            ->orderBy('name')
            ->get();

        return response()->json([
            'users' => $users,
        ]);
    }
}

