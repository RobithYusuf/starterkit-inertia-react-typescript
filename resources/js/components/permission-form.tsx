import { FormActions } from '@/components/form-actions';
import InputError from '@/components/input-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { index, store, update } from '@/routes/permissions';
import { Form } from '@inertiajs/react';

/** Creates a permission, or edits the given one. */
export function PermissionForm({
    permission,
}: {
    permission?: { id: number; name: string };
}) {
    return (
        <Form
            {...(permission ? update.form(permission.id) : store.form())}
            className="space-y-5"
        >
            {({ errors, processing }) => (
                <>
                    <div className="grid gap-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                            id="name"
                            name="name"
                            defaultValue={permission?.name}
                            required
                            aria-describedby="name-hint"
                            placeholder="e.g. edit-posts"
                        />
                        <p
                            id="name-hint"
                            className="text-sm text-muted-foreground"
                        >
                            Lowercase words joined by a dash, such as
                            “view-posts”.
                        </p>
                        <InputError message={errors.name} />
                    </div>

                    <FormActions
                        label={
                            permission ? 'Save changes' : 'Create permission'
                        }
                        processing={processing}
                        cancelHref={index()}
                    />
                </>
            )}
        </Form>
    );
}
