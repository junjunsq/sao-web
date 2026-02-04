import StatCard from '@/components/sao/stat-card';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import {
    FileCheck,
    AlertTriangle,
    Users,
    Calendar,
    Building,
    FileText,
} from 'lucide-react';
import StatusBadge from '@/components/sao/status-badge';

interface StaffDashboardProps {
    stats: {
        pending_clearances: number;
        active_cases: number;
        pending_proposals: number;
        open_concerns: number;
        active_organizations: number;
        upcoming_events: number;
    };
    recentConcerns: Array<{
        id: number;
        ticket_number: string;
        subject: string;
        priority: string;
        status: string;
        student: {
            name: string;
        };
    }>;
    pendingDocuments: Array<{
        id: number;
        request_number: string;
        document_type: string;
        status: string;
        student: {
            name: string;
        };
    }>;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'SAO Dashboard',
        href: '/sao/dashboard',
    },
];

export default function StaffDashboard({
    stats,
    recentConcerns,
    pendingDocuments,
}: StaffDashboardProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="SAO Staff Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                <div>
                    <h1 className="text-3xl font-bold">SAO Staff Dashboard</h1>
                    <p className="text-muted-foreground">
                        Manage student affairs and services
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <Link href="/sao/clearances">
                        <StatCard
                            title="Pending Clearances"
                            value={stats.pending_clearances}
                            description="Awaiting review"
                            icon={<FileCheck className="h-4 w-4" />}
                        />
                    </Link>
                    <Link href="/sao/discipline">
                        <StatCard
                            title="Active Cases"
                            value={stats.active_cases}
                            description="Disciplinary cases"
                            icon={<AlertTriangle className="h-4 w-4" />}
                        />
                    </Link>
                    <Link href="/sao/activities">
                        <StatCard
                            title="Pending Proposals"
                            value={stats.pending_proposals}
                            description="Activity proposals"
                            icon={<Calendar className="h-4 w-4" />}
                        />
                    </Link>
                    <Link href="/sao/concerns">
                        <StatCard
                            title="Open Concerns"
                            value={stats.open_concerns}
                            description="Student concerns"
                            icon={<AlertTriangle className="h-4 w-4" />}
                        />
                    </Link>
                    <Link href="/sao/organizations">
                        <StatCard
                            title="Active Organizations"
                            value={stats.active_organizations}
                            description="Student organizations"
                            icon={<Building className="h-4 w-4" />}
                        />
                    </Link>
                    <Link href="/sao/events">
                        <StatCard
                            title="Upcoming Events"
                            value={stats.upcoming_events}
                            description="Campus events"
                            icon={<Users className="h-4 w-4" />}
                        />
                    </Link>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    {/* Recent Concerns */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Recent Student Concerns</CardTitle>
                            <CardDescription>
                                Latest concerns from students
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {recentConcerns.length > 0 ? (
                                recentConcerns.map((concern) => (
                                    <div
                                        key={concern.id}
                                        className="flex items-start justify-between rounded-lg border p-3"
                                    >
                                        <div className="flex-1">
                                            <Link
                                                href={`/sao/concerns/${concern.id}`}
                                                className="font-medium hover:underline"
                                            >
                                                {concern.subject}
                                            </Link>
                                            <p className="text-xs text-muted-foreground">
                                                {concern.ticket_number} •{' '}
                                                {concern.student.name}
                                            </p>
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <StatusBadge status={concern.status} />
                                            <StatusBadge
                                                status={concern.priority}
                                            />
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-sm text-muted-foreground">
                                    No recent concerns
                                </p>
                            )}
                        </CardContent>
                    </Card>

                    {/* Pending Documents */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Pending Documents</CardTitle>
                            <CardDescription>
                                Documents awaiting processing
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {pendingDocuments.length > 0 ? (
                                pendingDocuments.map((doc) => (
                                    <div
                                        key={doc.id}
                                        className="flex items-start justify-between rounded-lg border p-3"
                                    >
                                        <div className="flex-1">
                                            <Link
                                                href={`/sao/documents/${doc.id}`}
                                                className="font-medium hover:underline"
                                            >
                                                {doc.document_type}
                                            </Link>
                                            <p className="text-xs text-muted-foreground">
                                                {doc.request_number} •{' '}
                                                {doc.student.name}
                                            </p>
                                        </div>
                                        <StatusBadge status={doc.status} />
                                    </div>
                                ))
                            ) : (
                                <p className="text-sm text-muted-foreground">
                                    No pending documents
                                </p>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
