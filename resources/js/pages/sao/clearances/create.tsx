import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'SAO',
        href: '/sao/dashboard',
    },
    {
        title: 'Clearances',
        href: '/sao/clearances',
    },
    {
        title: 'Create',
        href: '/sao/clearances/create',
    },
];

export default function ClearancesCreate() {
    const { data, setData, post, processing, errors } = useForm({
        student_number: '',
        course: '',
        year_level: '',
        semester: '',
        school_year: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/sao/clearances');
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Request Clearance" />
            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                <div>
                    <h1 className="text-3xl font-bold">Request Clearance</h1>
                    <p className="text-muted-foreground">
                        Submit a new clearance request
                    </p>
                </div>

                <Card className="max-w-2xl">
                    <CardHeader>
                        <CardTitle>Clearance Information</CardTitle>
                        <CardDescription>
                            Fill in the required information for your clearance
                            request
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="student_number">
                                    Student Number
                                </Label>
                                <Input
                                    id="student_number"
                                    value={data.student_number}
                                    onChange={(e) =>
                                        setData('student_number', e.target.value)
                                    }
                                    placeholder="Enter your student number"
                                />
                                <InputError message={errors.student_number} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="course">Course</Label>
                                <Input
                                    id="course"
                                    value={data.course}
                                    onChange={(e) =>
                                        setData('course', e.target.value)
                                    }
                                    placeholder="e.g., BS Computer Science"
                                />
                                <InputError message={errors.course} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="year_level">Year Level</Label>
                                <Select
                                    value={data.year_level}
                                    onValueChange={(value) =>
                                        setData('year_level', value)
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select year level" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="1st Year">
                                            1st Year
                                        </SelectItem>
                                        <SelectItem value="2nd Year">
                                            2nd Year
                                        </SelectItem>
                                        <SelectItem value="3rd Year">
                                            3rd Year
                                        </SelectItem>
                                        <SelectItem value="4th Year">
                                            4th Year
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                                <InputError message={errors.year_level} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="semester">Semester</Label>
                                <Select
                                    value={data.semester}
                                    onValueChange={(value) =>
                                        setData('semester', value)
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select semester" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="First">First</SelectItem>
                                        <SelectItem value="Second">
                                            Second
                                        </SelectItem>
                                        <SelectItem value="Summer">
                                            Summer
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                                <InputError message={errors.semester} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="school_year">School Year</Label>
                                <Input
                                    id="school_year"
                                    value={data.school_year}
                                    onChange={(e) =>
                                        setData('school_year', e.target.value)
                                    }
                                    placeholder="e.g., 2024-2025"
                                />
                                <InputError message={errors.school_year} />
                            </div>

                            <div className="flex gap-2 pt-4">
                                <Button type="submit" disabled={processing}>
                                    Submit Clearance Request
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => window.history.back()}
                                >
                                    Cancel
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
