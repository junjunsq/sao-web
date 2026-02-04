<?php

namespace App\Http\Controllers;

use App\Models\StudentDocument;
use Illuminate\Http\Request;
use Inertia\Inertia;

class StudentDocumentController extends Controller
{
    public function index()
    {
        $documents = StudentDocument::with(['student', 'processedBy', 'releasedBy'])
            ->when(auth()->user()->role === 'student', function ($query) {
                $query->where('student_id', auth()->id());
            })
            ->latest()
            ->paginate(10);

        return Inertia::render('sao/documents/index', [
            'documents' => $documents,
        ]);
    }

    public function create()
    {
        return Inertia::render('sao/documents/create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'document_type' => 'required|string',
            'purpose' => 'required|string',
        ]);

        StudentDocument::create([
            ...$validated,
            'student_id' => auth()->id(),
            'requested_date' => now(),
            'target_release_date' => now()->addDays(3),
            'status' => 'pending',
        ]);

        return redirect()->route('sao.documents.index')
            ->with('success', 'Document request submitted successfully.');
    }

    public function show(StudentDocument $document)
    {
        $document->load(['student', 'processedBy', 'releasedBy']);

        return Inertia::render('sao/documents/show', [
            'document' => $document,
        ]);
    }

    public function updateStatus(Request $request, StudentDocument $document)
    {
        $validated = $request->validate([
            'status' => 'required|in:pending,processing,ready,released,rejected',
            'notes' => 'nullable|string',
        ]);

        $updates = [
            'status' => $validated['status'],
            'notes' => $validated['notes'],
        ];

        if ($validated['status'] === 'processing') {
            $updates['processed_by'] = auth()->id();
        }

        if ($validated['status'] === 'released') {
            $updates['released_by'] = auth()->id();
            $updates['actual_release_date'] = now();
        }

        $document->update($updates);

        return back()->with('success', 'Document status updated successfully.');
    }
}
