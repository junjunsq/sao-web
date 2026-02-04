<?php

namespace App\Http\Controllers;

use App\Models\StudentOrganization;
use App\Models\OrganizationMember;
use Illuminate\Http\Request;
use Inertia\Inertia;

class OrganizationController extends Controller
{
    public function index()
    {
        $organizations = StudentOrganization::with(['adviser', 'president'])
            ->withCount('members')
            ->latest()
            ->paginate(12);

        return Inertia::render('sao/organizations/index', [
            'organizations' => $organizations,
        ]);
    }

    public function create()
    {
        return Inertia::render('sao/organizations/create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'acronym' => 'nullable|string|max:50',
            'description' => 'required|string',
            'type' => 'required|string',
            'adviser_id' => 'nullable|exists:users,id',
        ]);

        StudentOrganization::create([
            ...$validated,
            'status' => 'pending',
        ]);

        return redirect()->route('sao.organizations.index')
            ->with('success', 'Organization application submitted successfully.');
    }

    public function show(StudentOrganization $organization)
    {
        $organization->load(['adviser', 'president', 'members.user', 'activities']);

        return Inertia::render('sao/organizations/show', [
            'organization' => $organization,
        ]);
    }

    public function update(Request $request, StudentOrganization $organization)
    {
        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'acronym' => 'nullable|string|max:50',
            'description' => 'sometimes|string',
            'type' => 'sometimes|string',
            'status' => 'sometimes|in:pending,active,inactive,dissolved',
            'accreditation_date' => 'nullable|date',
            'accreditation_expiry' => 'nullable|date',
        ]);

        $organization->update($validated);

        return back()->with('success', 'Organization updated successfully.');
    }

    public function addMember(Request $request, StudentOrganization $organization)
    {
        $validated = $request->validate([
            'user_id' => 'required|exists:users,id',
            'position' => 'required|string',
            'joined_date' => 'required|date',
        ]);

        OrganizationMember::create([
            ...$validated,
            'organization_id' => $organization->id,
        ]);

        return back()->with('success', 'Member added successfully.');
    }
}
