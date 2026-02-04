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
import { FileText, Plus, Clock } from 'lucide-react';

interface Document {
    id: number;
    request_number: string;
    document_type: string;
    purpose: string;
    status: string;
    requested_date: string;
    target_release_date: string | null;
    student: {
        name: string;
    };
}

interface DocumentsIndexProps {
    documents: {
        data: Document[];
    };
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'SAO', href: '/sao/dashboard' },
    { title: 'Documents', href: '/sao/documents' },
];

export default function DocumentsIndex({ documents }: DocumentsIndexProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Document Requests" />
            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">Document Requests</h1>
                        <p className="text-muted-foreground">
                            Request and track official SAO documents
                        </p>
                    </div>
                    <Link href="/sao/documents/create">
                        <Button size="lg">
                            <Plus className="mr-2 h-4 w-4" />
                            Request Document
                        </Button>
                    </Link>
                </div>

                <div className="grid gap-4">
                    {documents.data.length > 0 ? (
                        documents.data.map((doc) => (
                            <Card key={doc.id} className="hover:shadow-md transition-shadow">
                                <CardHeader>
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-start gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900">
                                                <FileText className="h-5 w-5 text-blue-600 dark:text-blue-300" />
                                            </div>
                                            <div>
                                                <CardTitle className="text-lg">
                                                    {doc.document_type}
                                                </CardTitle>
                                                <CardDescription>
                                                    {doc.request_number} • {doc.student.name}
                                                </CardDescription>
                                            </div>
                                        </div>
                                        <StatusBadge status={doc.status} />
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-3">
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">
                                                Purpose
                                            </p>
                                            <p className="text-sm">{doc.purpose}</p>
                                        </div>
                                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                            <div className="flex items-center gap-1">
                                                <Clock className="h-4 w-4" />
                                                Requested: {new Date(doc.requested_date).toLocaleDateString()}
                                            </div>
                                            {doc.target_release_date && (
                                                <div className="flex items-center gap-1">
                                                    <Clock className="h-4 w-4" />
                                                    Target: {new Date(doc.target_release_date).toLocaleDateString()}
                                                </div>
                                            )}
                                        </div>
                                        <Link href={`/sao/documents/${doc.id}`}>
                                            <Button variant="outline" size="sm">
                                                View Details
                                            </Button>
                                        </Link>
                                    </div>
                                </CardContent>
                            </Card>
                        ))
                    ) : (
                        <Card>
                            <CardContent className="flex h-32 items-center justify-center">
                                <div className="text-center">
                                    <FileText className="mx-auto h-12 w-12 text-muted-foreground" />
                                    <p className="mt-2 text-muted-foreground">
                                        No document requests yet. Request your first document to get
                                        started.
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
