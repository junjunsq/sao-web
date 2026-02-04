import StatusBadge from '@/components/sao/status-badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { Megaphone, Plus } from 'lucide-react';

interface Announcement {
    id: number;
    title: string;
    content: string;
    category: string;
    priority: string;
    is_pinned: boolean;
    published_at: string;
    author: {
        name: string;
    };
}

interface AnnouncementsIndexProps {
    announcements: {
        data: Announcement[];
    };
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'SAO',
        href: '/sao/dashboard',
    },
    {
        title: 'Announcements',
        href: '/sao/announcements',
    },
];

export default function AnnouncementsIndex({
    announcements,
}: AnnouncementsIndexProps) {
    const pinnedAnnouncements = announcements.data.filter((a) => a.is_pinned);
    const regularAnnouncements = announcements.data.filter((a) => !a.is_pinned);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Announcements" />
            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">Announcements</h1>
                        <p className="text-muted-foreground">
                            Stay updated with the latest news from SAO
                        </p>
                    </div>
                    <Link href="/sao/announcements/create">
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Create Announcement
                        </Button>
                    </Link>
                </div>

                {/* Pinned Announcements */}
                {pinnedAnnouncements.length > 0 && (
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold">Pinned</h2>
                        <div className="grid gap-4">
                            {pinnedAnnouncements.map((announcement) => (
                                <Card
                                    key={announcement.id}
                                    className="border-l-4 border-l-primary"
                                >
                                    <CardHeader>
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-start gap-3">
                                                <Megaphone className="mt-1 h-5 w-5 text-muted-foreground" />
                                                <div>
                                                    <CardTitle>
                                                        {announcement.title}
                                                    </CardTitle>
                                                    <p className="text-sm text-muted-foreground">
                                                        {announcement.author.name} •{' '}
                                                        {new Date(
                                                            announcement.published_at,
                                                        ).toLocaleDateString()}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                <StatusBadge
                                                    status={announcement.category}
                                                />
                                                <StatusBadge
                                                    status={announcement.priority}
                                                />
                                            </div>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="line-clamp-3 text-sm">
                                            {announcement.content}
                                        </p>
                                        <Link
                                            href={`/sao/announcements/${announcement.id}`}
                                            className="mt-3 inline-block"
                                        >
                                            <Button variant="link" className="px-0">
                                                Read more →
                                            </Button>
                                        </Link>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                )}

                {/* Regular Announcements */}
                <div className="space-y-4">
                    {pinnedAnnouncements.length > 0 && (
                        <h2 className="text-xl font-semibold">All Announcements</h2>
                    )}
                    <div className="grid gap-4">
                        {regularAnnouncements.length > 0 ? (
                            regularAnnouncements.map((announcement) => (
                                <Card key={announcement.id}>
                                    <CardHeader>
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-start gap-3">
                                                <Megaphone className="mt-1 h-5 w-5 text-muted-foreground" />
                                                <div>
                                                    <CardTitle>
                                                        {announcement.title}
                                                    </CardTitle>
                                                    <p className="text-sm text-muted-foreground">
                                                        {announcement.author.name} •{' '}
                                                        {new Date(
                                                            announcement.published_at,
                                                        ).toLocaleDateString()}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                <StatusBadge
                                                    status={announcement.category}
                                                />
                                                <StatusBadge
                                                    status={announcement.priority}
                                                />
                                            </div>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="line-clamp-3 text-sm">
                                            {announcement.content}
                                        </p>
                                        <Link
                                            href={`/sao/announcements/${announcement.id}`}
                                            className="mt-3 inline-block"
                                        >
                                            <Button variant="link" className="px-0">
                                                Read more →
                                            </Button>
                                        </Link>
                                    </CardContent>
                                </Card>
                            ))
                        ) : (
                            <Card>
                                <CardContent className="flex h-32 items-center justify-center">
                                    <p className="text-muted-foreground">
                                        No announcements available.
                                    </p>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
