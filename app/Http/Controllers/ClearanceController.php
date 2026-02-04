<?php

namespace App\Http\Controllers;

use App\Models\StudentClearance;
use App\Models\ClearanceRequirement;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ClearanceController extends Controller
{
    public function index()
    {
        $clearances = StudentClearance::with(['user', 'approvedBy', 'requirements'])
            ->when(auth()->user()->role === 'student', function ($query) {
                $query->where('user_id', auth()->id());
            })
            ->latest()
            ->paginate(10);

        return Inertia::render('sao/clearances/index', [
            'clearances' => $clearances,
        ]);
    }

    public function create()
    {
        return Inertia::render('sao/clearances/create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'student_number' => 'required|string',
            'course' => 'required|string',
            'year_level' => 'required|string',
            'semester' => 'required|in:First,Second,Summer',
            'school_year' => 'required|string',
        ]);

        $clearance = StudentClearance::create([
            ...$validated,
            'user_id' => auth()->id(),
            'status' => 'pending',
        ]);

        // Create default clearance requirements
        $departments = ['Library', 'Registrar', 'Finance', 'Guidance', 'SAO', 'Clinic'];
        foreach ($departments as $department) {
            ClearanceRequirement::create([
                'clearance_id' => $clearance->id,
                'department' => $department,
                'status' => 'pending',
            ]);
        }

        return redirect()->route('sao.clearances.index')
            ->with('success', 'Clearance request submitted successfully.');
    }

    public function show(StudentClearance $clearance)
    {
        $clearance->load(['user', 'approvedBy', 'requirements.clearedBy']);

        return Inertia::render('sao/clearances/show', [
            'clearance' => $clearance,
        ]);
    }

    public function approve(StudentClearance $clearance)
    {
        $clearance->update([
            'status' => 'approved',
            'approved_by' => auth()->id(),
            'approved_at' => now(),
        ]);

        return back()->with('success', 'Clearance approved successfully.');
    }

    public function updateRequirement(Request $request, ClearanceRequirement $requirement)
    {
        $validated = $request->validate([
            'status' => 'required|in:pending,cleared,with_obligation',
            'obligation_details' => 'nullable|string',
        ]);

        $requirement->update([
            ...$validated,
            'cleared_by' => $validated['status'] === 'cleared' ? auth()->id() : null,
            'cleared_at' => $validated['status'] === 'cleared' ? now() : null,
        ]);

        return back()->with('success', 'Requirement updated successfully.');
    }
}
