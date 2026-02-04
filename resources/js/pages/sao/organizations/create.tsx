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
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Building, Users } from 'lucide-react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'SAO', href: '/sao/dashboard' },
    { title: 'Organizations', href: '/sao/organizations' },
    { title: 'Create', href: '/sao/organizations/create' },
];

export default function OrganizationsCreate() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        acronym: '',
        description: '',
        type: '',
        adviser_id: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/sao/organizations');
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Register Organization" />
            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                <div>
                    <h1 className="text-3xl font-bold">Register Student Organization</h1>
                    <p className="text-muted-foreground">
                        Submit your organization for SAO accreditation
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Building className="h-5 w-5" />
                                Organization Details
                            </CardTitle>
                            <CardDescription>
                                Provide information about your organization
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Organization Name *</Label>
                                <Input
                                    id="name"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="e.g., Computer Science Society"
                                    className="text-base"
                                />
                                <InputError message={errors.name} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="acronym">Acronym (Optional)</Label>
                                <Input
                                    id="acronym"
                                    value={data.acronym}
                                    onChange={(e) => setData('acronym', e.target.value)}
                                    placeholder="e.g., CSS"
                                    className="text-base"
                                />
                                <InputError message={errors.acronym} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="type">Organization Type *</Label>
                                <Select
                                    value={data.type}
                                    onValueChange={(value) => setData('type', value)}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select organization type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Academic">Academic</SelectItem>
                                        <SelectItem value="Social">Social</SelectItem>
                                        <SelectItem value="Cultural">Cultural</SelectItem>
                                        <SelectItem value="Religious">Religious</SelectItem>
                                        <SelectItem value="Sports">Sports</SelectItem>
                                        <SelectItem value="Service">Service</SelectItem>
                                        <SelectItem value="Special Interest">
                                            Special Interest
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                                <InputError message={errors.type} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="description">Description *</Label>
                                <Textarea
                                    id="description"
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    placeholder="Describe your organization's mission, vision, and activities..."
                                    rows={6}
                                    className="text-base"
                                />
                                <p className="text-sm text-muted-foreground">
                                    Include your organization's goals, activities, and how it benefits students
                                </p>
                                <InputError message={errors.description} />
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-blue-200 bg-blue-50 dark:border-blue-900 dark:bg-blue-950">
                        <CardHeader>
                            <CardTitle className="text-blue-900 dark:text-blue-100">
                                Accreditation Process
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="text-blue-800 dark:text-blue-200">
                            <ol className="list-decimal space-y-2 pl-5">
                                <li>Submit your organization registration form</li>
                                <li>SAO will review your application</li>
                                <li>Attend an orientation meeting (if required)</li>
                                <li>Receive accreditation approval</li>
                                <li>Start organizing activities!</li>
                            </ol>
                        </CardContent>
                    </Card>

                    <div className="flex gap-3">
                        <Button type="submit" disabled={processing} size="lg">
                            <Building className="mr-2 h-4 w-4" />
                            Submit for Accreditation
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => window.history.back()}
                            size="lg"
                        >
                            Cancel
                        </Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
