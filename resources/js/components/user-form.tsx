import { AvatarInput } from '@/components/avatar-input';
import { CheckboxList } from '@/components/checkbox-list';
import { FormActions } from '@/components/form-actions';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { index, store, update } from '@/routes/users';
import type { User } from '@/types';
import { Form } from '@inertiajs/react';

/** Creates a user, or edits the given one. */
export function UserForm({
    user,
    roles,
}: {
    user?: User & { roles: string[] };
    /** Roles the signed-in user may assign. */
    roles: string[];
}) {
    return (
        <Form
            {...(user ? update.form(user.id) : store.form())}
            resetOnError={['password', 'password_confirmation']}
            className="space-y-5"
        >
            {({ errors, processing }) => (
                <>
                    <AvatarInput
                        userName={user?.name}
                        currentUrl={user?.avatar_url}
                        error={errors.avatar}
                    />

                    <div className="grid gap-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                            id="name"
                            name="name"
                            defaultValue={user?.name}
                            required
                            autoComplete="off"
                            placeholder="Full name"
                        />
                        <InputError message={errors.name} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="email">Email address</Label>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            defaultValue={user?.email}
                            required
                            autoComplete="off"
                            placeholder="email@example.com"
                        />
                        <InputError message={errors.email} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="password">
                            {user ? 'New password' : 'Password'}
                        </Label>
                        <PasswordInput
                            id="password"
                            name="password"
                            required={!user}
                            autoComplete="new-password"
                            placeholder={
                                user
                                    ? 'Leave blank to keep the current password'
                                    : 'Password'
                            }
                        />
                        <InputError message={errors.password} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="password_confirmation">
                            Confirm password
                        </Label>
                        <PasswordInput
                            id="password_confirmation"
                            name="password_confirmation"
                            required={!user}
                            autoComplete="new-password"
                            placeholder="Confirm password"
                        />
                    </div>

                    <div className="grid gap-2">
                        <CheckboxList
                            legend="Roles"
                            name="roles"
                            options={roles}
                            defaultValue={user?.roles}
                            emptyMessage="There are no roles you can assign."
                        />
                        <InputError
                            message={errors.roles ?? errors['roles.0']}
                        />
                    </div>

                    <FormActions
                        label={user ? 'Save changes' : 'Create user'}
                        processing={processing}
                        cancelHref={index()}
                    />
                </>
            )}
        </Form>
    );
}
