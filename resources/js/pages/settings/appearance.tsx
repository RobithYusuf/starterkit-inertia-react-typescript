import { Head } from '@inertiajs/react';

import AppearanceTabs from '@/components/appearance-tabs';
import HeadingSmall from '@/components/heading-small';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertPosition, useAlertPosition } from '@/hooks/use-alert-position';
import { type BreadcrumbItem } from '@/types';

import AppLayout from '@/layouts/app-layout';
import SettingsLayout from '@/layouts/settings/layout';
import { edit as editAppearance } from '@/routes/appearance';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Appearance settings',
        href: editAppearance().url,
    },
];

const alertPositions: { value: AlertPosition; label: string }[] = [
    { value: 'top-right', label: 'Top Right' },
    { value: 'top-left', label: 'Top Left' },
    { value: 'top-center', label: 'Top Center' },
    { value: 'bottom-right', label: 'Bottom Right' },
    { value: 'bottom-left', label: 'Bottom Left' },
    { value: 'bottom-center', label: 'Bottom Center' },
];

export default function Appearance() {
    const { position, updatePosition } = useAlertPosition();

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Appearance settings" />

            <h1 className="sr-only">Appearance Settings</h1>

            <SettingsLayout>
                <div className="space-y-6">
                    <HeadingSmall
                        title="Appearance settings"
                        description="Update your account's appearance settings"
                    />
                    <AppearanceTabs />

                    <div className="border-t pt-6">
                        <HeadingSmall
                            title="Notification Position"
                            description="Choose where notifications appear on screen"
                        />
                        <div className="mt-4">
                            <Label htmlFor="alert-position">Alert Position</Label>
                            <Select value={position} onValueChange={(value) => updatePosition(value as AlertPosition)}>
                                <SelectTrigger className="mt-2 w-full sm:w-[200px]">
                                    <SelectValue placeholder="Select position" />
                                </SelectTrigger>
                                <SelectContent>
                                    {alertPositions.map((pos) => (
                                        <SelectItem key={pos.value} value={pos.value}>
                                            {pos.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </div>
            </SettingsLayout>
        </AppLayout>
    );
}
