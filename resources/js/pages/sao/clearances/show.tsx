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
import { Head, router, useForm } from '@inertiajs/react';
import { CheckCircle, Clock, XCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Label } from '@/components/ui/label';

interface ClearanceRequirement {
    id: number;
    department: string;
    status: string;
    obligation_details: string | null;
    cleared_at: string | null;
    cleared_by: {
        name: string;
    } | null;
}

interface Clearance {
    id: number;
    student_number: string;
    course: string;
    year_level: string;
    semester: string;
    school_year: string;
    status: string;
    remarks: string | null;
    created_at: string;
    approved_at: string | null;
    user: {
        name: string;
        email: string;
    };
    approved_by: {
        name: string;
    } | null;
    requirements: ClearanceRequirement[];
}

interface ClearanceShowProps {
    clearance: Clearance;
    auth: {
        user: {
            role: string;
        };
    };
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'SAO', href: '/sao/dashboard' },
    { title: 'Clearances', href: '/sao/clearances' },
    { title: 'Details', href: '#' },
];

export default function ClearanceShow({ clearance, auth }: ClearanceShowProps) {
    const { data, setData, put, processing } = useForm({
        status: '',
        obligation_details: '',
    });

    const handleApprove = () => {
        router.post(`/sao/clearances/${clearance.id}/approve`, {}, {
            preserveScroll: true,
        });
    };

    const updateRequirement = (requirementId: number, status: string) => {
        router.put(`/sao/clearance-requirements/${requirementId}`, {
            status,
            obligation_details: data.obligation_details,
        }, {
            preserveScroll: true,
        });
    };

    const clearedCount = clearance.requirements.filter(r => r.status === 'cleared').length;
    const totalCount = clearance.requirements.length;
    const progress = (clearedCount / totalCount) * 100;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Clearance - ${clearance.semester} ${clearance.school_year}`} />
            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header */}
                <div className="flex items-start justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">
                            {clearance.semester} Semester {clearance.school_year}
                        </h1>
                        <p className="text-muted-foreground">
                            Clearance Details & Requirements
                        </p>
                    </div>
                    <StatusBadge status={clearance.status} />
                </div>

                {/* Student Info Card */}
                <Card className="border-l-4 border-l-primary">
                    <CardHeader>
                        <CardTitle>Student Information</CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        <div>
                            <Label className="text-muted-foreground">Name</Label>
                            <p className="font-medium">{clearance.user.name}</p>
                        </div>
                        <div>
                            <Label className="text-muted-foreground">Student Number</Label>
                            <p className="font-medium">{clearance.student_number}</p>
                        </div>
                        <div>
                            <Label className="text-muted-foreground">Course</Label>
                            <p className="font-medium">{clearance.course}</p>
                        </div>
                        <div>
                            <Label className="text-muted-foreground">Year Level</Label>
                            <p className="font-medium">{clearance.year_level}</p>
                        </div>
                    </CardContent>
                </Card>

                {/* Progress Card */}
                <Card>
                    <CardHeader>
                        <CardTitle>Clearance Progress</CardTitle>
                        <CardDescription>
                            {clearedCount} of {totalCount} requirements cleared
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                                <span>{progress.toFixed(0)}% Complete</span>
                                <span className="text-muted-foreground">
                                    {totalCount - clearedCount} pending
                                </span>
                            </div>
                            <div className="h-2 w-full rounded-full bg-gray-200">
                                <div
                                    className="h-2 rounded-full bg-green-500 transition-all"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Requirements */}
                <Card>
                    <CardHeader>
                        <CardTitle>Department Requirements</CardTitle>
                        <CardDescription>
                            Check clearance status for each department
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {clearance.requirements.map((req) => (
                            <div
                                key={req.id}
                                className="flex items-center justify-between rounded-lg border p-4"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                                        {req.status === 'cleared' && (
                                            <CheckCircle className="h-5 w-5 text-green-600" />
                                        )}
                                        {req.status === 'pending' && (
                                            <Clock className="h-5 w-5 text-yellow-600" />
                                        )}
                                        {req.status === 'with_obligation' && (
                                            <XCircle className="h-5 w-5 text-red-600" />
                                        )}
                                    </div>
                                    <div>
                                        <p className="font-medium">{req.department}</p>
                                        {req.obligation_details && (
                                            <p className="text-sm text-muted-foreground">
                                                {req.obligation_details}
                                            </p>
                                        )}
                                        {req.cleared_at && (
                                            <p className="text-xs text-muted-foreground">
                                                Cleared by {req.cleared_by?.name} on{' '}
                                                {new Date(req.cleared_at).toLocaleDateString()}
                                            </p>
                                        )}
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <StatusBadge status={req.status} />
                                    {auth.user.role !== 'student' && req.status !== 'cleared' && (
                                        <Button
                                            size="sm"
                                            onClick={() => updateRequirement(req.id, 'cleared')}
                                        >
                                            Clear
                                        </Button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                {/* Approval Section */}
                {auth.user.role !== 'student' && clearance.status === 'pending' && clearedCount === totalCount && (
                    <Card className="border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950">
                        <CardHeader>
                            <CardTitle className="text-green-900 dark:text-green-100">
                                Ready for Approval
                            </CardTitle>
                            <CardDescription className="text-green-700 dark:text-green-300">
                                All requirements have been cleared. You can now approve this
                                clearance.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Button onClick={handleApprove} size="lg" className="bg-green-600 hover:bg-green-700">
                                <CheckCircle className="mr-2 h-4 w-4" />
                                Approve Clearance
                            </Button>
                        </CardContent>
                    </Card>
                )}

                {clearance.approved_at && (
                    <Card className="border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950">
                        <CardContent className="flex items-center gap-4 pt-6">
                            <CheckCircle className="h-8 w-8 text-green-600" />
                            <div>
                                <p className="font-medium text-green-900 dark:text-green-100">
                                    Clearance Approved
                                </p>
                                <p className="text-sm text-green-700 dark:text-green-300">
                                    Approved by {clearance.approved_by?.name} on{' '}
                                    {new Date(clearance.approved_at).toLocaleDateString()}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </AppLayout>
    );
}
