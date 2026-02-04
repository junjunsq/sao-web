import StatusBadge from '@/components/sao/status-badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { ArrowLeft, Calendar, Megaphone, User, Pin, Edit, Trash2 } from 'lucide-react';

interface Announcement {
    id: number;
    title: string;
    content: string;
    category: string;
    priority: string;
    is_pinned: boolean;
    published_at: string;
    expires_at: string | null;
    author: {
        id: number;
        name: string;
    };
}

interface AnnouncementShowProps {
    announcement: Announcement;
}

export default function AnnouncementShow({ announcement }: AnnouncementShowProps) {
    const { props } = usePage();
    const userRole = (props.auth as any)?.user?.role;
    const canManage = userRole === 'admin' || userRole === 'sao_staff';
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'SAO',
            href: '/sao/dashboard',
        },
        {
            title: 'Announcements',
            href: '/sao/announcements',
        },
        {
            title: announcement.title,
            href: `/sao/announcements/${announcement.id}`,
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`${announcement.title} - Announcements`} />
            
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="mb-6">
                        <Link href="/sao/announcements">
                            <Button 
                                variant="outline" 
                                className="mb-4 border-gray-300 hover:bg-gray-50"
                            >
                                <ArrowLeft className="w-4 h-4 mr-2" />
                                Back to Announcements
                            </Button>
                        </Link>
                    </div>

                    {/* Announcement Card */}
                    <Card className={`bg-white rounded-2xl shadow-xl ${announcement.is_pinned ? 'border-l-4 border-l-blue-600' : 'border-2 border-gray-100'}`}>
                        <CardContent className="p-8">
                            {/* Title Section */}
                            <div className="mb-6">
                                <div className="flex items-start gap-4 mb-4">
                                    <div className={`${announcement.is_pinned ? 'bg-gradient-to-br from-blue-500 to-blue-600' : 'bg-gradient-to-br from-gray-500 to-gray-600'} rounded-lg p-3 flex-shrink-0`}>
                                        {announcement.is_pinned ? (
                                            <Pin className="w-6 h-6 text-white" />
                                        ) : (
                                            <Megaphone className="w-6 h-6 text-white" />
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <h1 className="text-3xl font-bold text-gray-900 mb-3">
                                            {announcement.title}
                                        </h1>
                                        <div className="flex flex-wrap gap-2">
                                            <StatusBadge status={announcement.category} />
                                            <StatusBadge status={announcement.priority} />
                                            {announcement.is_pinned && (
                                                <span className="inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                                                    <Pin className="w-3 h-3 mr-1" />
                                                    Pinned
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Meta Information */}
                                <div className="flex flex-wrap gap-6 text-sm text-gray-600 border-t border-b border-gray-200 py-4">
                                    <div className="flex items-center gap-2">
                                        <User className="w-4 h-4 text-gray-400" />
                                        <span className="font-medium">Posted by:</span>
                                        <span>{announcement.author.name}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Calendar className="w-4 h-4 text-gray-400" />
                                        <span className="font-medium">Published:</span>
                                        <span>
                                            {new Date(announcement.published_at).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric',
                                            })}
                                        </span>
                                    </div>
                                    {announcement.expires_at && (
                                        <div className="flex items-center gap-2">
                                            <Calendar className="w-4 h-4 text-gray-400" />
                                            <span className="font-medium">Expires:</span>
                                            <span>
                                                {new Date(announcement.expires_at).toLocaleDateString('en-US', {
                                                    year: 'numeric',
                                                    month: 'long',
                                                    day: 'numeric',
                                                })}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="prose prose-lg max-w-none">
                                <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                                    {announcement.content}
                                </div>
                            </div>

                            {/* Action Buttons - Only for admin and sao_staff */}
                            {canManage && (
                                <div className="flex items-center gap-3 mt-8 pt-6 border-t border-gray-200">
                                    <Button
                                        onClick={() => router.visit(`/sao/announcements/${announcement.id}/edit`)}
                                        variant="outline"
                                        className="border-blue-300 text-blue-600 hover:bg-blue-50"
                                    >
                                        <Edit className="w-4 h-4 mr-2" />
                                        Edit Announcement
                                    </Button>
                                    <Button
                                        onClick={() => {
                                            if (confirm('Are you sure you want to delete this announcement?')) {
                                                router.delete(`/sao/announcements/${announcement.id}`);
                                            }
                                        }}
                                        variant="outline"
                                        className="border-red-300 text-red-600 hover:bg-red-50"
                                    >
                                        <Trash2 className="w-4 h-4 mr-2" />
                                        Delete
                                    </Button>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
