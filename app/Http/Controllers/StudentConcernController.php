<?php

namespace App\Http\Controllers;

use App\Models\StudentConcern;
use Illuminate\Http\Request;
use Inertia\Inertia;

class StudentConcernController extends Controller
{
    public function index()
    {
        $concerns = StudentConcern::with(['student', 'assignedTo'])
            ->when(auth()->user()->role === 'student', function ($query) {
                $query->where('student_id', auth()->id());
            })
            ->latest()
            ->paginate(10);

        return Inertia::render('sao/concerns/index', [
            'concerns' => $concerns,
        ]);
    }

    public function create()
    {
        return Inertia::render('sao/concerns/create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'category' => 'required|string',
            'subject' => 'required|string|max:255',
            'description' => 'required|string',
            'priority' => 'required|in:low,medium,high,urgent',
        ]);

        StudentConcern::create([
            ...$validated,
            'student_id' => auth()->id(),
            'status' => 'open',
        ]);

        return redirect()->route('sao.concerns.index')
            ->with('success', 'Concern submitted successfully.');
    }

    public function show(StudentConcern $concern)
    {
        $concern->load(['student', 'assignedTo']);

        return Inertia::render('sao/concerns/show', [
            'concern' => $concern,
        ]);
    }

    public function update(Request $request, StudentConcern $concern)
    {
        $validated = $request->validate([
            'status' => 'required|in:open,in_progress,resolved,closed',
            'resolution' => 'nullable|string',
            'assigned_to' => 'nullable|exists:users,id',
        ]);

        $concern->update([
            ...$validated,
            'resolved_at' => in_array($validated['status'], ['resolved', 'closed']) ? now() : null,
        ]);

        return back()->with('success', 'Concern updated successfully.');
    }
}
