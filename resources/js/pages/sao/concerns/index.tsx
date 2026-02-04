import StatusBadge from '@/components/sao/status-badge';
import { Button } from '@/components/ui/button';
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
import { HelpCircle, Plus, AlertTriangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface Concern {
    id: number;
    ticket_number: string;
    category: string;
    subject: string;
    description: string;
    priority: string;
    status: string;
    created_at: string;
    student: {
        name: string;
    };
    assigned_to: {
        name: string;
    } | null;
}

interface ConcernsIndexProps {
    concerns: {
        data: Concern[];
    };
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'SAO', href: '/sao/dashboard' },
    { title: 'Concerns', href: '/sao/concerns' },
];

const priorityColors: Record<string, string> = {
    low: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200',
    medium: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    high: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
    urgent: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
};

export default function ConcernsIndex({ concerns }: ConcernsIndexProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Student Concerns" />
            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">Student Concerns</h1>
                        <p className="text-muted-foreground">
                            Submit and track your concerns and inquiries
                        </p>
                    </div>
                    <Link href="/sao/concerns/create">
                        <Button size="lg">
                            <Plus className="mr-2 h-4 w-4" />
                            Submit Concern
                        </Button>
                    </Link>
                </div>

                <div className="grid gap-4">
                    {concerns.data.length > 0 ? (
                        concerns.data.map((concern) => (
                            <Card
                                key={concern.id}
                                className="hover:shadow-md transition-shadow"
                            >
                                <CardHeader>
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-start gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-900">
                                                {concern.priority === 'urgent' ? (
                                                    <AlertTriangle className="h-5 w-5 text-orange-600 dark:text-orange-300" />
                                                ) : (
                                                    <HelpCircle className="h-5 w-5 text-orange-600 dark:text-orange-300" />
                                                )}
                                            </div>
                                            <div className="flex-1">
                                                <CardTitle className="text-lg">
                                                    {concern.subject}
                                                </CardTitle>
                                                <CardDescription>
                                                    {concern.ticket_number} • {concern.student.name}
                                                </CardDescription>
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <StatusBadge status={concern.status} />
                                            <Badge
                                                variant="outline"
                                                className={priorityColors[concern.priority]}
                                            >
                                                {concern.priority}
                                            </Badge>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-3">
                                        <p className="text-sm line-clamp-2">
                                            {concern.description}
                                        </p>
                                        <div className="flex items-center justify-between text-sm">
                                            <div className="flex items-center gap-4 text-muted-foreground">
                                                <span>Category: {concern.category}</span>
                                                <span>
                                                    Submitted:{' '}
                                                    {new Date(
                                                        concern.created_at,
                                                    ).toLocaleDateString()}
                                                </span>
                                                {concern.assigned_to && (
                                                    <span>
                                                        Assigned to: {concern.assigned_to.name}
                                                    </span>
                                                )}
                                            </div>
                                            <Link href={`/sao/concerns/${concern.id}`}>
                                                <Button variant="outline" size="sm">
                                                    View Details
                                                </Button>
                                            </Link>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))
                    ) : (
                        <Card>
                            <CardContent className="flex h-32 items-center justify-center">
                                <div className="text-center">
                                    <HelpCircle className="mx-auto h-12 w-12 text-muted-foreground" />
                                    <p className="mt-2 text-muted-foreground">
                                        No concerns yet. Submit a concern if you need help.
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
