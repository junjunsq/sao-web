<?php

namespace App\Http\Controllers;

use App\Models\CampusEvent;
use App\Models\EventAttendance;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CampusEventController extends Controller
{
    public function index()
    {
        $events = CampusEvent::with(['organizer'])
            ->withCount('attendances')
            ->latest('start_datetime')
            ->paginate(12);

        return Inertia::render('sao/events/index', [
            'events' => $events,
        ]);
    }

    public function create()
    {
        return Inertia::render('sao/events/create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'type' => 'required|string',
            'venue' => 'required|string',
            'start_datetime' => 'required|date',
            'end_datetime' => 'required|date|after:start_datetime',
            'target_audience' => 'required|string',
            'is_mandatory' => 'required|boolean',
            'max_participants' => 'nullable|integer|min:1',
        ]);

        CampusEvent::create([
            ...$validated,
            'organized_by' => auth()->id(),
            'status' => 'scheduled',
        ]);

        return redirect()->route('sao.events.index')
            ->with('success', 'Event created successfully.');
    }

    public function show(CampusEvent $event)
    {
        $event->load(['organizer', 'attendances.user']);

        return Inertia::render('sao/events/show', [
            'event' => $event,
            'isRegistered' => $event->attendances()->where('user_id', auth()->id())->exists(),
        ]);
    }

    public function register(CampusEvent $event)
    {
        EventAttendance::firstOrCreate([
            'event_id' => $event->id,
            'user_id' => auth()->id(),
        ], [
            'registered_at' => now(),
            'status' => 'registered',
        ]);

        return back()->with('success', 'Successfully registered for the event.');
    }

    public function markAttendance(Request $request, CampusEvent $event)
    {
        $validated = $request->validate([
            'user_id' => 'required|exists:users,id',
        ]);

        $attendance = EventAttendance::where('event_id', $event->id)
            ->where('user_id', $validated['user_id'])
            ->first();

        if ($attendance) {
            $attendance->update([
                'attended_at' => now(),
                'status' => 'attended',
            ]);
        }

        return back()->with('success', 'Attendance marked successfully.');
    }
}
