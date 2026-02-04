<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Announcement;
use App\Models\CampusEvent;
use App\Models\StudentOrganization;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class SAOSeeder extends Seeder
{
    public function run(): void
    {
        // Create admin user
        $admin = User::create([
            'name' => 'SAO Administrator',
            'email' => 'admin@sao.edu',
            'password' => Hash::make('password'),
            'role' => 'admin',
            'email_verified_at' => now(),
        ]);

        // Create SAO staff
        $staff = User::create([
            'name' => 'SAO Staff',
            'email' => 'staff@sao.edu',
            'password' => Hash::make('password'),
            'role' => 'sao_staff',
            'email_verified_at' => now(),
        ]);

        // Create sample students
        $students = [];
        for ($i = 1; $i <= 5; $i++) {
            $students[] = User::create([
                'name' => "Student {$i}",
                'email' => "student{$i}@sao.edu",
                'password' => Hash::make('password'),
                'role' => 'student',
                'student_number' => '2024-' . str_pad($i, 5, '0', STR_PAD_LEFT),
                'course' => 'BS Computer Science',
                'year_level' => ['1st Year', '2nd Year', '3rd Year', '4th Year'][rand(0, 3)],
                'email_verified_at' => now(),
            ]);
        }

        // Create announcements
        Announcement::create([
            'title' => 'Welcome to Student Affairs Office Portal',
            'content' => 'We are pleased to announce the launch of our new Student Affairs Office portal. This platform will help streamline all SAO-related processes and services.',
            'category' => 'General',
            'priority' => 'important',
            'is_pinned' => true,
            'posted_by' => $admin->id,
            'published_at' => now(),
        ]);

        Announcement::create([
            'title' => 'Clearance Processing for AY 2024-2025',
            'content' => 'All students are required to complete their clearance requirements before the end of the semester. Please ensure all obligations are settled.',
            'category' => 'Academic',
            'priority' => 'urgent',
            'is_pinned' => false,
            'posted_by' => $staff->id,
            'published_at' => now(),
        ]);

        // Create campus events
        CampusEvent::create([
            'title' => 'Student Orientation 2025',
            'description' => 'Welcome orientation for all incoming students. Learn about campus life, resources, and opportunities.',
            'type' => 'Orientation',
            'venue' => 'University Auditorium',
            'start_datetime' => now()->addDays(7),
            'end_datetime' => now()->addDays(7)->addHours(4),
            'target_audience' => 'All Incoming Students',
            'is_mandatory' => true,
            'max_participants' => 500,
            'organized_by' => $admin->id,
            'status' => 'scheduled',
        ]);

        CampusEvent::create([
            'title' => 'Leadership Training Seminar',
            'description' => 'Develop your leadership skills and learn effective team management strategies.',
            'type' => 'Seminar',
            'venue' => 'Conference Room A',
            'start_datetime' => now()->addDays(14),
            'end_datetime' => now()->addDays(14)->addHours(3),
            'target_audience' => 'Student Leaders',
            'is_mandatory' => false,
            'max_participants' => 100,
            'organized_by' => $staff->id,
            'status' => 'scheduled',
        ]);

        // Create student organizations
        StudentOrganization::create([
            'name' => 'Computer Science Society',
            'acronym' => 'CSS',
            'description' => 'An organization dedicated to promoting excellence in computer science education and fostering collaboration among CS students.',
            'type' => 'Academic',
            'adviser_id' => $staff->id,
            'status' => 'active',
            'accreditation_date' => now()->subMonths(6),
            'accreditation_expiry' => now()->addMonths(6),
        ]);

        StudentOrganization::create([
            'name' => 'Student Council',
            'acronym' => 'SC',
            'description' => 'The official student government body representing all students and addressing their concerns.',
            'type' => 'Governance',
            'adviser_id' => $admin->id,
            'status' => 'active',
            'accreditation_date' => now()->subYear(),
            'accreditation_expiry' => now()->addYear(),
        ]);

        // Create sample clearances for students
        foreach ($students as $index => $student) {
            \App\Models\StudentClearance::create([
                'user_id' => $student->id,
                'student_number' => $student->student_number,
                'course' => $student->course,
                'year_level' => $student->year_level,
                'semester' => '1st Semester',
                'school_year' => '2024-2025',
                'status' => ['pending', 'approved', 'completed'][rand(0, 2)],
            ]);
        }

        // Create sample events with attendance
        for ($i = 1; $i <= 5; $i++) {
            $event = CampusEvent::create([
                'title' => "Campus Event {$i}",
                'description' => "This is a sample campus event number {$i} for demonstration purposes.",
                'type' => ['seminar', 'workshop', 'cultural', 'sports'][rand(0, 3)],
                'venue' => ['Auditorium', 'Gymnasium', 'Conference Hall', 'Open Field'][rand(0, 3)],
                'start_datetime' => now()->addDays(rand(1, 30)),
                'end_datetime' => now()->addDays(rand(1, 30))->addHours(3),
                'target_audience' => 'All Students',
                'is_mandatory' => (bool)rand(0, 1),
                'max_participants' => rand(50, 200),
                'organized_by' => $staff->id,
                'status' => 'scheduled',
            ]);

            // Register some students
            foreach (array_slice($students, 0, rand(2, 4)) as $student) {
                \App\Models\EventAttendance::create([
                    'event_id' => $event->id,
                    'user_id' => $student->id,
                    'registered_at' => now(),
                    'status' => 'registered',
                ]);
            }
        }

        // Create sample documents
        foreach (array_slice($students, 0, 3) as $student) {
            \App\Models\StudentDocument::create([
                'student_id' => $student->id,
                'request_number' => 'REQ-' . date('Y') . '-' . str_pad(rand(1, 999), 3, '0', STR_PAD_LEFT),
                'document_type' => ['Good Moral', 'Certificate of Enrollment', 'ID Validation'][rand(0, 2)],
                'purpose' => 'For school requirements',
                'status' => ['pending', 'processing', 'ready'][rand(0, 2)],
                'requested_date' => now()->subDays(rand(1, 10)),
            ]);
        }

        // Create sample concerns
        foreach (array_slice($students, 0, 2) as $student) {
            \App\Models\StudentConcern::create([
                'student_id' => $student->id,
                'ticket_number' => 'TKT-' . date('Y') . '-' . str_pad(rand(1, 999), 3, '0', STR_PAD_LEFT),
                'category' => ['Academic', 'Financial', 'Facilities', 'Student Welfare'][rand(0, 3)],
                'priority' => ['low', 'medium', 'high'][rand(0, 2)],
                'subject' => 'Sample student concern',
                'description' => 'This is a sample concern for testing purposes.',
                'status' => ['open', 'in_progress'][rand(0, 1)],
            ]);
        }

        // Create more announcements
        for ($i = 1; $i <= 3; $i++) {
            Announcement::create([
                'title' => "Important Update #{$i}",
                'content' => "This is announcement number {$i}. Stay informed about campus activities and requirements.",
                'category' => ['General', 'Academic', 'Events'][rand(0, 2)],
                'priority' => ['normal', 'important'][rand(0, 1)],
                'is_pinned' => false,
                'posted_by' => rand(0, 1) ? $admin->id : $staff->id,
                'published_at' => now()->subDays(rand(1, 7)),
            ]);
        }

        // Create more organizations
        $orgTypes = ['Academic', 'Cultural', 'Sports', 'Service'];
        $orgNames = [
            ['Engineering Society', 'ES'],
            ['Cultural Arts Club', 'CAC'],
            ['Basketball Team', 'BBT'],
            ['Volunteer Corps', 'VC'],
        ];

        foreach ($orgNames as $index => $org) {
            StudentOrganization::create([
                'name' => $org[0],
                'acronym' => $org[1],
                'description' => "Official {$org[0]} of the university.",
                'type' => $orgTypes[$index],
                'adviser_id' => rand(0, 1) ? $admin->id : $staff->id,
                'status' => 'active',
                'accreditation_date' => now()->subMonths(rand(3, 12)),
                'accreditation_expiry' => now()->addMonths(rand(6, 12)),
            ]);
        }

        $this->command->info('SAO sample data seeded successfully!');
        $this->command->info('');
        $this->command->info('Login Credentials:');
        $this->command->info('Admin: admin@sao.edu / password');
        $this->command->info('Staff: staff@sao.edu / password');
        $this->command->info('Student: student1@sao.edu / password');
    }
}
