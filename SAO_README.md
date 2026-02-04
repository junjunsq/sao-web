# Student Affairs Office (SAO) Website

A comprehensive web-based system for managing Student Affairs Office operations, built with Laravel 12, Inertia.js, and React.

## Features

### 1. Student Clearance Processing
- Submit and track clearance requests
- Department-wise clearance requirements
- Automated clearance approval workflow
- Status tracking (Pending, In Review, Approved, Rejected)

### 2. Student Discipline & Conduct
- Record and manage disciplinary cases
- Case severity levels (Minor, Moderate, Major, Severe)
- Case status tracking and resolution
- Sanction and action taken documentation

### 3. Student Organizations & Activities
- Register and manage student organizations
- Organization accreditation system
- Member management
- Activity proposal submission and approval
- Event planning and tracking

### 4. Student Welfare & Support Services
- Student concern ticket system
- Priority-based concern handling
- Assignment and resolution tracking
- Multiple concern categories

### 5. Campus Events & Co-Curricular Programs
- Event creation and management
- Event registration for students
- Attendance tracking
- Mandatory/optional event designation

### 6. Document Issuance & Endorsements
- Request documents (Good Moral, No Disciplinary Record, etc.)
- Document processing workflow
- Status tracking and notifications
- Release management

### 7. Announcements & Communications
- Create and publish announcements
- Priority levels (Normal, Important, Urgent)
- Pinned announcements
- Category-based organization

## Technology Stack

- **Backend**: Laravel 12.40.2 (PHP 8.2.12)
- **Frontend**: React 19.2.0 with Inertia.js 2.1.4
- **Database**: SQLite
- **Styling**: Tailwind CSS 4.1.12
- **Authentication**: Laravel Fortify 1.32.1

## Installation

1. Clone the repository
2. Install PHP dependencies:
   ```bash
   composer install
   ```

3. Install Node dependencies:
   ```bash
   npm install
   ```

4. Copy `.env.example` to `.env` and configure your environment
5. Generate application key:
   ```bash
   php artisan key:generate
   ```

6. Run database migrations:
   ```bash
   php artisan migrate
   ```

7. Seed the database with sample data:
   ```bash
   php artisan db:seed --class=SAOSeeder
   ```

8. Build frontend assets:
   ```bash
   npm run build
   ```

9. Start the development server:
   ```bash
   php artisan serve
   ```

## Default Credentials

After seeding the database, you can login with:

- **Admin**: admin@sao.edu / password
- **SAO Staff**: staff@sao.edu / password
- **Student**: student1@sao.edu / password

## User Roles

- **Student**: Access to personal clearances, concerns, document requests, event registration
- **SAO Staff**: Manage clearances, organizations, activities, concerns, events, documents
- **Admin**: Full system access with administrative privileges

## Module Overview

### Clearances
- Students request clearances for specific semesters
- Each clearance has multiple department requirements (Library, Registrar, Finance, etc.)
- Departments mark requirements as cleared or with obligation
- SAO staff approve final clearance

### Disciplinary Cases
- Record violations and incidents
- Track investigation and resolution process
- Document sanctions and actions taken
- Case severity classification

### Organizations
- Organization registration and accreditation
- Member management with positions
- Adviser assignment
- Status tracking (Pending, Active, Inactive, Dissolved)

### Activity Proposals
- Organizations submit activity proposals
- Include budget, venue, participants, objectives
- SAO review and approval process
- Track proposal status

### Student Concerns
- Students submit concerns via ticket system
- Categorized by type (Academic, Financial, Personal, etc.)
- Priority levels (Low, Medium, High, Urgent)
- Assignment to SAO staff for resolution

### Campus Events
- Create and manage campus-wide events
- Set mandatory or optional attendance
- Student registration system
- Attendance marking and tracking

### Documents
- Request various documents (Good Moral, Certificates, etc.)
- Processing workflow (Pending → Processing → Ready → Released)
- Target release dates
- Staff assignment

### Announcements
- Post announcements to students
- Pin important announcements
- Set expiry dates
- Category and priority classification

## Development

Run development server with hot reload:
```bash
npm run dev
```

Run tests:
```bash
php artisan test
```

## License

This project is open-sourced software licensed under the MIT license.
