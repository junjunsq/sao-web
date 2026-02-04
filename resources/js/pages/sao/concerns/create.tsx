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
import { HelpCircle, Send } from 'lucide-react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'SAO', href: '/sao/dashboard' },
    { title: 'Concerns', href: '/sao/concerns' },
    { title: 'Submit', href: '/sao/concerns/create' },
];

export default function ConcernsCreate() {
    const { data, setData, post, processing, errors } = useForm({
        category: '',
        subject: '',
        description: '',
        priority: 'medium',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/sao/concerns');
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Submit Concern" />
            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                <div>
                    <h1 className="text-3xl font-bold">Submit a Concern</h1>
                    <p className="text-muted-foreground">
                        Get help with any student-related issues or questions
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <HelpCircle className="h-5 w-5" />
                                Concern Details
                            </CardTitle>
                            <CardDescription>
                                Provide details about your concern
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="category">Category *</Label>
                                    <Select
                                        value={data.category}
                                        onValueChange={(value) => setData('category', value)}
                                    >
                                        <SelectTrigger className="text-base">
                                            <SelectValue placeholder="Select category" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Academic">Academic</SelectItem>
                                            <SelectItem value="Financial">Financial</SelectItem>
                                            <SelectItem value="Personal">Personal</SelectItem>
                                            <SelectItem value="Facility">Facility</SelectItem>
                                            <SelectItem value="Organization">
                                                Organization
                                            </SelectItem>
                                            <SelectItem value="Event">Event</SelectItem>
                                            <SelectItem value="Other">Other</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <InputError message={errors.category} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="priority">Priority Level *</Label>
                                    <Select
                                        value={data.priority}
                                        onValueChange={(value) => setData('priority', value)}
                                    >
                                        <SelectTrigger className="text-base">
                                            <SelectValue placeholder="Select priority" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="low">Low - General inquiry</SelectItem>
                                            <SelectItem value="medium">
                                                Medium - Needs attention
                                            </SelectItem>
                                            <SelectItem value="high">
                                                High - Important issue
                                            </SelectItem>
                                            <SelectItem value="urgent">
                                                Urgent - Critical matter
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <InputError message={errors.priority} />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="subject">Subject *</Label>
                                <Input
                                    id="subject"
                                    value={data.subject}
                                    onChange={(e) => setData('subject', e.target.value)}
                                    placeholder="Brief summary of your concern"
                                    className="text-base"
                                />
                                <InputError message={errors.subject} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="description">Description *</Label>
                                <Textarea
                                    id="description"
                                    value={data.description}
                                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                                        setData('description', e.target.value)
                                    }
                                    placeholder="Please provide detailed information about your concern..."
                                    rows={6}
                                    className="text-base"
                                />
                                <p className="text-sm text-muted-foreground">
                                    Include relevant details to help us address your concern effectively
                                </p>
                                <InputError message={errors.description} />
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-blue-200 bg-blue-50 dark:border-blue-900 dark:bg-blue-950">
                        <CardHeader>
                            <CardTitle className="text-blue-900 dark:text-blue-100">
                                What Happens Next?
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-blue-800 dark:text-blue-200">
                            <ol className="list-decimal space-y-1 pl-5">
                                <li>Your concern will be assigned a ticket number</li>
                                <li>An SAO staff member will be assigned to handle it</li>
                                <li>You'll receive updates on the progress</li>
                                <li>The staff will work to resolve your concern</li>
                                <li>You'll be notified when it's resolved</li>
                            </ol>
                        </CardContent>
                    </Card>

                    <div className="flex gap-3">
                        <Button type="submit" disabled={processing} size="lg">
                            <Send className="mr-2 h-4 w-4" />
                            Submit Concern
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
