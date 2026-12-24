import { Head } from '@inertiajs/react';

import AppearanceTabs from '@/components/appearance-tabs';
import HeadingSmall from '@/components/heading-small';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    ALERT_POSITIONS,
    type AlertPosition,
    useAlertPosition,
} from '@/hooks/use-alert-position';

import { edit as editAppearance } from '@/routes/appearance';

const label = (position: AlertPosition): string => {
    const text = position.replace('-', ' ');

    return text.charAt(0).toUpperCase() + text.slice(1);
};

export default function Appearance() {
    const { position, updatePosition } = useAlertPosition();

    return (
        <>
            <Head title="Appearance settings" />

            <h1 className="sr-only">Appearance Settings</h1>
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
                        <Select
                            value={position}
                            onValueChange={(value) =>
                                updatePosition(value as AlertPosition)
                            }
                        >
                            <SelectTrigger
                                id="alert-position"
                                className="mt-2 w-full sm:w-[200px]"
                            >
                                <SelectValue placeholder="Select position" />
                            </SelectTrigger>
                            <SelectContent>
                                {ALERT_POSITIONS.map((option) => (
                                    <SelectItem key={option} value={option}>
                                        {label(option)}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </div>
        </>
    );
}

Appearance.layout = {
    breadcrumbs: [{ title: 'Appearance settings', href: editAppearance() }],
};
