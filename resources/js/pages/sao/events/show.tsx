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
import { Head, router } from '@inertiajs/react';
import { Calendar, MapPin, Users, UserCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Label } from '@/components/ui/label';

interface Event {
    id: number;
    title: string;
    description: string;
    type: string;
    venue: string;
    start_datetime: string;
    end_datetime: string;
    target_audience: string;
    is_mandatory: boolean;
    max_participants: number | null;
    status: string;
    organizer: {
        name: string;
    };
    attendances: Array<{
        id: number;
        user: {
            name: string;
            email: string;
        };
        status: string;
        attended_at: string | null;
    }>;
}

interface EventShowProps {
    event: Event;
    isRegistered: boolean;
    auth: {
        user: {
            role: string;
        };
    };
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'SAO', href: '/sao/dashboard' },
    { title: 'Events', href: '/sao/events' },
    { title: 'Details', href: '#' },
];

export default function EventShow({ event, isRegistered, auth }: EventShowProps) {
    const handleRegister = () => {
        router.post(`/sao/events/${event.id}/register`, {}, {
            preserveScroll: true,
        });
    };

    const attendedCount = event.attendances.filter(a => a.status === 'attended').length;
    const registeredCount = event.attendances.length;
    const isFull = event.max_participants && registeredCount >= event.max_participants;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={event.title} />
            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header */}
                <div className="flex items-start justify-between">
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                            <h1 className="text-3xl font-bold">{event.title}</h1>
                            {event.is_mandatory && (
                                <Badge variant="destructive">Mandatory</Badge>
                            )}
                        </div>
                        <p className="text-muted-foreground">
                            Organized by {event.organizer.name}
                        </p>
                    </div>
                    <StatusBadge status={event.status} />
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    {/* Main Content */}
                    <div className="space-y-6 lg:col-span-2">
                        {/* Event Details */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Event Details</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <Label className="text-muted-foreground">Description</Label>
                                    <p className="mt-1 whitespace-pre-wrap">{event.description}</p>
                                </div>
                                <Separator />
                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="flex items-start gap-3">
                                        <Calendar className="mt-1 h-5 w-5 text-muted-foreground" />
                                        <div>
                                            <Label className="text-muted-foreground">Date & Time</Label>
                                            <p className="font-medium">
                                                {new Date(event.start_datetime).toLocaleString()}
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                to {new Date(event.end_datetime).toLocaleString()}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <MapPin className="mt-1 h-5 w-5 text-muted-foreground" />
                                        <div>
                                            <Label className="text-muted-foreground">Venue</Label>
                                            <p className="font-medium">{event.venue}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <Users className="mt-1 h-5 w-5 text-muted-foreground" />
                                        <div>
                                            <Label className="text-muted-foreground">Target Audience</Label>
                                            <p className="font-medium">{event.target_audience}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <UserCheck className="mt-1 h-5 w-5 text-muted-foreground" />
                                        <div>
                                            <Label className="text-muted-foreground">Participants</Label>
                                            <p className="font-medium">
                                                {registeredCount} registered
                                                {event.max_participants && ` / ${event.max_participants} max`}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Attendees List (Staff Only) */}
                        {auth.user.role !== 'student' && event.attendances.length > 0 && (
                            <Card>
                                <CardHeader>
                                    <CardTitle>Registered Participants</CardTitle>
                                    <CardDescription>
                                        {attendedCount} attended out of {registeredCount} registered
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-2">
                                        {event.attendances.map((attendance) => (
                                            <div
                                                key={attendance.id}
                                                className="flex items-center justify-between rounded-lg border p-3"
                                            >
                                                <div>
                                                    <p className="font-medium">
                                                        {attendance.user.name}
                                                    </p>
                                                    <p className="text-sm text-muted-foreground">
                                                        {attendance.user.email}
                                                    </p>
                                                </div>
                                                <StatusBadge status={attendance.status} />
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Registration Card */}
                        {auth.user.role === 'student' && (
                            <Card>
                                <CardHeader>
                                    <CardTitle>Registration</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    {isRegistered ? (
                                        <div className="rounded-lg bg-green-50 p-4 text-green-900 dark:bg-green-950 dark:text-green-100">
                                            <p className="font-medium">You're registered!</p>
                                            <p className="text-sm">
                                                See you at the event.
                                            </p>
                                        </div>
                                    ) : isFull ? (
                                        <div className="rounded-lg bg-red-50 p-4 text-red-900 dark:bg-red-950 dark:text-red-100">
                                            <p className="font-medium">Event is full</p>
                                            <p className="text-sm">
                                                Registration has reached maximum capacity.
                                            </p>
                                        </div>
                                    ) : event.status === 'completed' || event.status === 'cancelled' ? (
                                        <div className="rounded-lg bg-gray-50 p-4 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
                                            <p className="font-medium">Registration closed</p>
                                            <p className="text-sm">
                                                This event has {event.status}.
                                            </p>
                                        </div>
                                    ) : (
                                        <Button
                                            onClick={handleRegister}
                                            className="w-full"
                                            size="lg"
                                        >
                                            Register for Event
                                        </Button>
                                    )}
                                </CardContent>
                            </Card>
                        )}

                        {/* Event Type */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Event Type</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Badge variant="outline" className="text-base">
                                    {event.type}
                                </Badge>
                            </CardContent>
                        </Card>

                        {/* Event Stats */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Statistics</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-muted-foreground">
                                        Registered
                                    </span>
                                    <span className="font-medium">{registeredCount}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-muted-foreground">
                                        Attended
                                    </span>
                                    <span className="font-medium">{attendedCount}</span>
                                </div>
                                {event.max_participants && (
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-muted-foreground">
                                            Capacity
                                        </span>
                                        <span className="font-medium">
                                            {((registeredCount / event.max_participants) * 100).toFixed(0)}%
                                        </span>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
