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
import { FileText, Send } from 'lucide-react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'SAO', href: '/sao/dashboard' },
    { title: 'Documents', href: '/sao/documents' },
    { title: 'Request', href: '/sao/documents/create' },
];

export default function DocumentsCreate() {
    const { data, setData, post, processing, errors } = useForm({
        document_type: '',
        purpose: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/sao/documents');
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Request Document" />
            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                <div>
                    <h1 className="text-3xl font-bold">Request Document</h1>
                    <p className="text-muted-foreground">
                        Submit a request for official SAO documents
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <FileText className="h-5 w-5" />
                                Document Request
                            </CardTitle>
                            <CardDescription>
                                Select the document type and provide the purpose
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="document_type">Document Type *</Label>
                                <Select
                                    value={data.document_type}
                                    onValueChange={(value) =>
                                        setData('document_type', value)
                                    }
                                >
                                    <SelectTrigger className="text-base">
                                        <SelectValue placeholder="Select document type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Good Moral Certificate">
                                            Good Moral Certificate
                                        </SelectItem>
                                        <SelectItem value="Certificate of No Disciplinary Record">
                                            Certificate of No Disciplinary Record
                                        </SelectItem>
                                        <SelectItem value="Student Endorsement Letter">
                                            Student Endorsement Letter
                                        </SelectItem>
                                        <SelectItem value="Scholarship Endorsement">
                                            Scholarship Endorsement
                                        </SelectItem>
                                        <SelectItem value="Competition Endorsement">
                                            Competition Endorsement
                                        </SelectItem>
                                        <SelectItem value="Organization Certification">
                                            Organization Certification
                                        </SelectItem>
                                        <SelectItem value="Other">Other</SelectItem>
                                    </SelectContent>
                                </Select>
                                <InputError message={errors.document_type} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="purpose">Purpose *</Label>
                                <Textarea
                                    id="purpose"
                                    value={data.purpose}
                                    onChange={(e) => setData('purpose', e.target.value)}
                                    placeholder="e.g., Scholarship application, Job application, Internship requirement..."
                                    rows={4}
                                    className="text-base"
                                />
                                <p className="text-sm text-muted-foreground">
                                    Please specify where and why you need this document
                                </p>
                                <InputError message={errors.purpose} />
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-yellow-200 bg-yellow-50 dark:border-yellow-900 dark:bg-yellow-950">
                        <CardHeader>
                            <CardTitle className="text-yellow-900 dark:text-yellow-100">
                                Processing Information
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-yellow-800 dark:text-yellow-200">
                            <p>
                                <strong>Processing Time:</strong> 3-5 business days
                            </p>
                            <p>
                                <strong>Requirements:</strong> Valid student ID, No pending obligations
                            </p>
                            <p>
                                <strong>Claiming:</strong> Visit SAO office during office hours
                            </p>
                        </CardContent>
                    </Card>

                    <div className="flex gap-3">
                        <Button type="submit" disabled={processing} size="lg">
                            <Send className="mr-2 h-4 w-4" />
                            Submit Request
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
