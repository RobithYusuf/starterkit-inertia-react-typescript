import { CheckboxList } from '@/components/checkbox-list';
import { FormActions } from '@/components/form-actions';
import InputError from '@/components/input-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { index, store, update } from '@/routes/roles';
import { Form } from '@inertiajs/react';

export type EditableRole = {
    id: number;
    name: string;
    permissions: string[];
    is_system: boolean;
};

/** Creates a role, or edits the given one. */
export function RoleForm({
    role,
    permissions,
}: {
    role?: EditableRole;
    /** Permissions the signed-in user may grant. */
    permissions: string[];
}) {
    return (
        <Form
            {...(role ? update.form(role.id) : store.form())}
            className="space-y-5"
        >
            {({ errors, processing }) => (
                <>
                    <div className="grid gap-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                            id="name"
                            name="name"
                            defaultValue={role?.name}
                            required
                            readOnly={role?.is_system}
                            aria-describedby={
                                role?.is_system ? 'name-hint' : undefined
                            }
                            placeholder="e.g. editor"
                        />
                        {role?.is_system && (
                            <p
                                id="name-hint"
                                className="text-sm text-muted-foreground"
                            >
                                The app relies on this role, so its name cannot
                                be changed.
                            </p>
                        )}
                        <InputError message={errors.name} />
                    </div>

                    <div className="grid gap-2">
                        <CheckboxList
                            legend="Permissions"
                            name="permissions"
                            options={permissions}
                            defaultValue={role?.permissions}
                            emptyMessage="There are no permissions you can grant."
                        />
                        <InputError
                            message={
                                errors.permissions ?? errors['permissions.0']
                            }
                        />
                    </div>

                    <FormActions
                        label={role ? 'Save changes' : 'Create role'}
                        processing={processing}
                        cancelHref={index()}
                    />
                </>
            )}
        </Form>
    );
}
