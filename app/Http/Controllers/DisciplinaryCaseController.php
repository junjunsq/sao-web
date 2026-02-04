<?php

namespace App\Http\Controllers;

use App\Models\DisciplinaryCase;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DisciplinaryCaseController extends Controller
{
    public function index()
    {
        $cases = DisciplinaryCase::with(['student', 'handler'])
            ->when(auth()->user()->role === 'student', function ($query) {
                $query->where('student_id', auth()->id());
            })
            ->latest()
            ->paginate(10);

        return Inertia::render('sao/discipline/index', [
            'cases' => $cases,
        ]);
    }

    public function create()
    {
        $students = User::where('role', 'student')
            ->select('id', 'name', 'student_number')
            ->orderBy('name')
            ->get();

        return Inertia::render('sao/discipline/create', [
            'students' => $students,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'student_id' => 'required|exists:users,id',
            'violation_type' => 'required|string',
            'description' => 'required|string',
            'incident_date' => 'required|date',
            'reported_by' => 'required|string',
            'severity' => 'required|in:minor,moderate,major,severe',
        ]);

        DisciplinaryCase::create($validated);

        return redirect()->route('sao.discipline.index')
            ->with('success', 'Disciplinary case recorded successfully.');
    }

    public function show(DisciplinaryCase $case)
    {
        $case->load(['student', 'handler']);

        return Inertia::render('sao/discipline/show', [
            'case' => $case,
        ]);
    }

    public function update(Request $request, DisciplinaryCase $case)
    {
        $validated = $request->validate([
            'status' => 'required|in:reported,under_investigation,resolved,closed',
            'action_taken' => 'nullable|string',
            'sanction' => 'nullable|string',
        ]);

        $case->update([
            ...$validated,
            'handled_by' => auth()->id(),
            'resolved_at' => in_array($validated['status'], ['resolved', 'closed']) ? now() : null,
        ]);

        return back()->with('success', 'Case updated successfully.');
    }
}
