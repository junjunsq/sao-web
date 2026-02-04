<?php

namespace App\Http\Controllers;

use App\Models\Announcement;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AnnouncementController extends Controller
{
    public function index()
    {
        $announcements = Announcement::with('author')
            ->when(auth()->user()->role === 'student', function ($query) {
                $query->published();
            })
            ->latest('published_at')
            ->paginate(10);

        return Inertia::render('sao/announcements/index', [
            'announcements' => $announcements,
        ]);
    }

    public function create()
    {
        return Inertia::render('sao/announcements/create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'category' => 'required|string',
            'priority' => 'required|in:normal,important,urgent',
            'is_pinned' => 'boolean',
            'published_at' => 'nullable|date',
            'expires_at' => 'nullable|date|after:published_at',
        ]);

        Announcement::create([
            ...$validated,
            'posted_by' => auth()->id(),
            'is_pinned' => $validated['is_pinned'] ?? false,
        ]);

        return redirect()->route('sao.announcements.index')
            ->with('success', 'Announcement created successfully.');
    }

    public function show(Announcement $announcement)
    {
        $announcement->load('author');

        return Inertia::render('sao/announcements/show', [
            'announcement' => $announcement,
        ]);
    }

    public function update(Request $request, Announcement $announcement)
    {
        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
            'content' => 'sometimes|string',
            'category' => 'sometimes|string',
            'priority' => 'sometimes|in:normal,important,urgent',
            'is_pinned' => 'boolean',
            'published_at' => 'nullable|date',
            'expires_at' => 'nullable|date',
        ]);

        $announcement->update($validated);

        return back()->with('success', 'Announcement updated successfully.');
    }

    public function destroy(Announcement $announcement)
    {
        $announcement->delete();

        return redirect()->route('sao.announcements.index')
            ->with('success', 'Announcement deleted successfully.');
    }
}
