import ProfileController from '@/actions/App/Http/Controllers/Settings/ProfileController';
import { send } from '@/routes/verification';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { Transition } from '@headlessui/react';
import { Form, Head, Link, usePage } from '@inertiajs/react';
import { useState, useEffect } from 'react';

import DeleteUser from '@/components/delete-user';
import HeadingSmall from '@/components/heading-small';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import SettingsLayout from '@/layouts/settings/layout';
import { edit } from '@/routes/profile';
import { Upload, User } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Profile settings',
        href: edit().url,
    },
];

export default function Profile({
    mustVerifyEmail,
    status,
}: {
    mustVerifyEmail: boolean;
    status?: string;
}) {
    const { auth } = usePage<SharedData>().props;
    const [previewImage, setPreviewImage] = useState<string | null>(
        auth.user.profile_picture ? `/storage/${auth.user.profile_picture}` : null
    );
    const [previewCover, setPreviewCover] = useState<string | null>(
        auth.user.cover_photo ? `/storage/${auth.user.cover_photo}` : null
    );

    // Update previews when auth.user changes (after form submission)
    useEffect(() => {
        if (auth.user.profile_picture) {
            setPreviewImage(`/storage/${auth.user.profile_picture}`);
        }
        if (auth.user.cover_photo) {
            setPreviewCover(`/storage/${auth.user.cover_photo}`);
        }
    }, [auth.user.profile_picture, auth.user.cover_photo]);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewCover(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Profile settings" />

            <SettingsLayout>
                <div className="space-y-6">
                    <HeadingSmall
                        title="Profile information"
                        description="Update your name, email address, profile picture, and cover photo"
                    />

                    <Form
                        {...ProfileController.update.form()}
                        options={{
                            preserveScroll: true,
                            forceFormData: true,
                        }}
                        className="space-y-6"
                    >
                        {({ processing, recentlySuccessful, errors }) => (
                            <>
                                {/* Cover Photo */}
                                <div className="grid gap-2">
                                    <Label>Cover Photo</Label>
                                    <div className="relative w-full h-48 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg overflow-hidden">
                                        {previewCover ? (
                                            <img
                                                src={previewCover}
                                                alt="Cover"
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <div className="text-center text-gray-400">
                                                    <Upload className="w-12 h-12 mx-auto mb-2" />
                                                    <p className="text-sm">No cover photo</p>
                                                </div>
                                            </div>
                                        )}
                                        <div className="absolute bottom-4 right-4">
                                            <Input
                                                id="cover_photo"
                                                type="file"
                                                name="cover_photo"
                                                accept="image/jpeg,image/png,image/jpg,image/gif"
                                                onChange={handleCoverChange}
                                                className="hidden"
                                            />
                                            <Label
                                                htmlFor="cover_photo"
                                                className="cursor-pointer inline-flex items-center px-4 py-2 bg-white border border-gray-300 rounded-md font-semibold text-xs text-gray-700 uppercase tracking-widest shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition ease-in-out duration-150"
                                            >
                                                <Upload className="w-4 h-4 mr-2" />
                                                Change Cover
                                            </Label>
                                        </div>
                                    </div>
                                    <p className="text-sm text-gray-500">
                                        JPG, PNG or GIF. Max size 5MB. Recommended: 1500x500px
                                    </p>
                                    <InputError className="mt-2" message={errors.cover_photo} />
                                </div>

                                {/* Profile Picture */}
                                <div className="grid gap-2">
                                    <Label>Profile Picture</Label>
                                    <div className="flex items-center gap-6">{/* Rest remains the same */}
                                        <div className="relative">
                                            {previewImage ? (
                                                <img
                                                    src={previewImage}
                                                    alt="Profile"
                                                    className="w-24 h-24 rounded-full object-cover border-4 border-blue-100"
                                                />
                                            ) : (
                                                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center border-4 border-blue-100">
                                                    <User className="w-12 h-12 text-white" />
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex-1">
                                            <Input
                                                id="profile_picture"
                                                type="file"
                                                name="profile_picture"
                                                accept="image/jpeg,image/png,image/jpg,image/gif"
                                                onChange={handleImageChange}
                                                className="hidden"
                                            />
                                            <Label
                                                htmlFor="profile_picture"
                                                className="cursor-pointer inline-flex items-center px-4 py-2 bg-white border border-gray-300 rounded-md font-semibold text-xs text-gray-700 uppercase tracking-widest shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition ease-in-out duration-150"
                                            >
                                                <Upload className="w-4 h-4 mr-2" />
                                                Upload Photo
                                            </Label>
                                            <p className="mt-2 text-sm text-gray-500">
                                                JPG, PNG or GIF. Max size 2MB.
                                            </p>
                                            <InputError className="mt-2" message={errors.profile_picture} />
                                        </div>
                                    </div>
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="name">Name</Label>

                                    <Input
                                        id="name"
                                        className="mt-1 block w-full"
                                        defaultValue={auth.user.name}
                                        name="name"
                                        required
                                        autoComplete="name"
                                        placeholder="Full name"
                                    />

                                    <InputError
                                        className="mt-2"
                                        message={errors.name}
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="email">Email address</Label>

                                    <Input
                                        id="email"
                                        type="email"
                                        className="mt-1 block w-full"
                                        defaultValue={auth.user.email}
                                        name="email"
                                        required
                                        autoComplete="username"
                                        placeholder="Email address"
                                    />

                                    <InputError
                                        className="mt-2"
                                        message={errors.email}
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="role">Role</Label>

                                    <Input
                                        id="role"
                                        type="text"
                                        className="mt-1 block w-full bg-gray-50 cursor-not-allowed"
                                        value={auth.user.role}
                                        disabled
                                        readOnly
                                    />
                                    <p className="text-sm text-gray-500">Your account role cannot be changed</p>
                                </div>

                                {mustVerifyEmail &&
                                    auth.user.email_verified_at === null && (
                                        <div>
                                            <p className="-mt-4 text-sm text-muted-foreground">
                                                Your email address is
                                                unverified.{' '}
                                                <Link
                                                    href={send()}
                                                    as="button"
                                                    className="text-foreground underline decoration-neutral-300 underline-offset-4 transition-colors duration-300 ease-out hover:decoration-current! dark:decoration-neutral-500"
                                                >
                                                    Click here to resend the
                                                    verification email.
                                                </Link>
                                            </p>

                                            {status ===
                                                'verification-link-sent' && (
                                                <div className="mt-2 text-sm font-medium text-green-600">
                                                    A new verification link has
                                                    been sent to your email
                                                    address.
                                                </div>
                                            )}
                                        </div>
                                    )}

                                <div className="flex items-center gap-4">
                                    <Button
                                        disabled={processing}
                                        data-test="update-profile-button"
                                    >
                                        Save
                                    </Button>

                                    <Transition
                                        show={recentlySuccessful}
                                        enter="transition ease-in-out"
                                        enterFrom="opacity-0"
                                        leave="transition ease-in-out"
                                        leaveTo="opacity-0"
                                    >
                                        <p className="text-sm text-neutral-600">
                                            Saved
                                        </p>
                                    </Transition>
                                </div>
                            </>
                        )}
                    </Form>
                </div>

                <DeleteUser />
            </SettingsLayout>
        </AppLayout>
    );
}
