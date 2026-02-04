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
import { Calendar, MapPin, Users, Clock } from 'lucide-react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'SAO', href: '/sao/dashboard' },
    { title: 'Events', href: '/sao/events' },
    { title: 'Create', href: '/sao/events/create' },
];

export default function EventsCreate() {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        description: '',
        type: '',
        venue: '',
        start_datetime: '',
        end_datetime: '',
        target_audience: '',
        is_mandatory: false,
        max_participants: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/sao/events');
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Campus Event" />
            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                <div>
                    <h1 className="text-3xl font-bold">Create Campus Event</h1>
                    <p className="text-muted-foreground">
                        Schedule a new event for students
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="max-w-4xl space-y-6">
                    {/* Basic Information */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Calendar className="h-5 w-5" />
                                Event Information
                            </CardTitle>
                            <CardDescription>
                                Provide the basic details about the event
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="title">Event Title *</Label>
                                <Input
                                    id="title"
                                    value={data.title}
                                    onChange={(e) => setData('title', e.target.value)}
                                    placeholder="e.g., Freshmen Orientation 2025"
                                    className="text-base"
                                />
                                <InputError message={errors.title} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="description">Description *</Label>
                                <Textarea
                                    id="description"
                                    value={data.description}
                                    onChange={(e) =>
                                        setData('description', e.target.value)
                                    }
                                    placeholder="Provide a detailed description of the event..."
                                    rows={5}
                                    className="text-base"
                                />
                                <InputError message={errors.description} />
                            </div>

                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="type">Event Type *</Label>
                                    <Select
                                        value={data.type}
                                        onValueChange={(value) => setData('type', value)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select event type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Orientation">
                                                Orientation
                                            </SelectItem>
                                            <SelectItem value="Assembly">Assembly</SelectItem>
                                            <SelectItem value="Recognition">
                                                Recognition
                                            </SelectItem>
                                            <SelectItem value="Seminar">Seminar</SelectItem>
                                            <SelectItem value="Workshop">Workshop</SelectItem>
                                            <SelectItem value="Competition">
                                                Competition
                                            </SelectItem>
                                            <SelectItem value="Social">Social</SelectItem>
                                            <SelectItem value="Cultural">Cultural</SelectItem>
                                            <SelectItem value="Sports">Sports</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <InputError message={errors.type} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="target_audience">Target Audience *</Label>
                                    <Select
                                        value={data.target_audience}
                                        onValueChange={(value) =>
                                            setData('target_audience', value)
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select audience" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="All Students">
                                                All Students
                                            </SelectItem>
                                            <SelectItem value="Freshmen">Freshmen</SelectItem>
                                            <SelectItem value="Sophomores">
                                                Sophomores
                                            </SelectItem>
                                            <SelectItem value="Juniors">Juniors</SelectItem>
                                            <SelectItem value="Seniors">Seniors</SelectItem>
                                            <SelectItem value="Organization Leaders">
                                                Organization Leaders
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <InputError message={errors.target_audience} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Date, Time & Venue */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <MapPin className="h-5 w-5" />
                                Schedule & Location
                            </CardTitle>
                            <CardDescription>
                                Set the event schedule and venue
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="venue">Venue *</Label>
                                <Input
                                    id="venue"
                                    value={data.venue}
                                    onChange={(e) => setData('venue', e.target.value)}
                                    placeholder="e.g., University Gymnasium"
                                    className="text-base"
                                />
                                <InputError message={errors.venue} />
                            </div>

                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="start_datetime">Start Date & Time *</Label>
                                    <Input
                                        id="start_datetime"
                                        type="datetime-local"
                                        value={data.start_datetime}
                                        onChange={(e) =>
                                            setData('start_datetime', e.target.value)
                                        }
                                        className="text-base"
                                    />
                                    <InputError message={errors.start_datetime} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="end_datetime">End Date & Time *</Label>
                                    <Input
                                        id="end_datetime"
                                        type="datetime-local"
                                        value={data.end_datetime}
                                        onChange={(e) =>
                                            setData('end_datetime', e.target.value)
                                        }
                                        className="text-base"
                                    />
                                    <InputError message={errors.end_datetime} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Additional Settings */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Users className="h-5 w-5" />
                                Attendance Settings
                            </CardTitle>
                            <CardDescription>
                                Configure participation requirements
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="max_participants">
                                    Maximum Participants (Optional)
                                </Label>
                                <Input
                                    id="max_participants"
                                    type="number"
                                    value={data.max_participants}
                                    onChange={(e) =>
                                        setData('max_participants', e.target.value)
                                    }
                                    placeholder="Leave blank for unlimited"
                                    className="text-base"
                                />
                                <InputError message={errors.max_participants} />
                            </div>

                            <div className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    id="is_mandatory"
                                    checked={data.is_mandatory}
                                    onChange={(e) =>
                                        setData('is_mandatory', e.target.checked)
                                    }
                                    className="h-4 w-4 rounded border-gray-300"
                                />
                                <Label htmlFor="is_mandatory" className="cursor-pointer">
                                    Make this event mandatory for all students
                                </Label>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Actions */}
                    <div className="flex gap-3">
                        <Button type="submit" disabled={processing} size="lg">
                            <Calendar className="mr-2 h-4 w-4" />
                            Create Event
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
