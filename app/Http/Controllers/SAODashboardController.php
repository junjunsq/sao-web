<?php

namespace App\Http\Controllers;

use App\Models\{
    StudentClearance,
    DisciplinaryCase,
    StudentOrganization,
    ActivityProposal,
    StudentConcern,
    CampusEvent,
    StudentDocument,
    Announcement
};
use Inertia\Inertia;

class SAODashboardController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        if ($user->role === 'student') {
            return $this->studentDashboard();
        }

        return $this->staffDashboard();
    }

    private function studentDashboard()
    {
        $userId = auth()->id();

        return Inertia::render('sao/dashboard/student', [
            'stats' => [
                'clearances' => StudentClearance::where('user_id', $userId)->count(),
                'concerns' => StudentConcern::where('student_id', $userId)->count(),
                'documents' => StudentDocument::where('student_id', $userId)->count(),
                'events' => \App\Models\EventAttendance::where('user_id', $userId)->count(),
            ],
            'recentAnnouncements' => Announcement::published()->latest('published_at')->take(5)->get(),
            'upcomingEvents' => CampusEvent::where('start_datetime', '>', now())
                ->orderBy('start_datetime')
                ->take(5)
                ->get(),
            'myClearances' => StudentClearance::where('user_id', $userId)
                ->latest()
                ->take(3)
                ->get(),
        ]);
    }

    private function staffDashboard()
    {
        return Inertia::render('sao/dashboard/staff', [
            'stats' => [
                'pending_clearances' => StudentClearance::where('status', 'pending')->count(),
                'active_cases' => DisciplinaryCase::whereIn('status', ['reported', 'under_investigation'])->count(),
                'pending_proposals' => ActivityProposal::where('status', 'submitted')->count(),
                'open_concerns' => StudentConcern::where('status', 'open')->count(),
                'active_organizations' => StudentOrganization::where('status', 'active')->count(),
                'upcoming_events' => CampusEvent::where('start_datetime', '>', now())->count(),
            ],
            'recentConcerns' => StudentConcern::with('student')
                ->latest()
                ->take(5)
                ->get(),
            'pendingDocuments' => StudentDocument::with('student')
                ->where('status', 'pending')
                ->latest()
                ->take(5)
                ->get(),
        ]);
    }
}
