<?php

namespace App\Http\Controllers;

use App\Models\ActivityProposal;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ActivityProposalController extends Controller
{
    public function index()
    {
        $proposals = ActivityProposal::with(['organization', 'submittedBy', 'reviewedBy'])
            ->when(auth()->user()->role === 'student', function ($query) {
                $query->where('submitted_by', auth()->id());
            })
            ->latest()
            ->paginate(10);

        return Inertia::render('sao/activities/index', [
            'proposals' => $proposals,
        ]);
    }

    public function create()
    {
        $organizations = auth()->user()->role !== 'student'
            ? \App\Models\StudentOrganization::where('status', 'active')->get()
            : [];

        return Inertia::render('sao/activities/create', [
            'organizations' => $organizations,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'organization_id' => 'nullable|exists:student_organizations,id',
            'activity_title' => 'required|string|max:255',
            'description' => 'required|string',
            'venue' => 'required|string',
            'start_datetime' => 'required|date',
            'end_datetime' => 'required|date|after:start_datetime',
            'expected_participants' => 'required|integer|min:1',
            'estimated_budget' => 'required|numeric|min:0',
            'objectives' => 'required|string',
        ]);

        ActivityProposal::create([
            ...$validated,
            'submitted_by' => auth()->id(),
            'status' => 'submitted',
        ]);

        return redirect()->route('sao.activities.index')
            ->with('success', 'Activity proposal submitted successfully.');
    }

    public function show(ActivityProposal $proposal)
    {
        $proposal->load(['organization', 'submittedBy', 'reviewedBy']);

        return Inertia::render('sao/activities/show', [
            'proposal' => $proposal,
        ]);
    }

    public function review(Request $request, ActivityProposal $proposal)
    {
        $validated = $request->validate([
            'status' => 'required|in:approved,rejected',
            'rejection_reason' => 'required_if:status,rejected|nullable|string',
        ]);

        $proposal->update([
            ...$validated,
            'reviewed_by' => auth()->id(),
            'reviewed_at' => now(),
        ]);

        return back()->with('success', 'Proposal reviewed successfully.');
    }
}
