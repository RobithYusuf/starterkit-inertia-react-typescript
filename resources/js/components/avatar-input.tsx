import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { UserAvatar } from '@/components/user-avatar';
import { Camera, X } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';

/**
 * Submits `avatar` with the new image, or `remove_avatar` when the image was removed.
 */
export function AvatarInput({
    userName = '',
    currentUrl = null,
    error,
}: {
    userName?: string;
    currentUrl?: string | null;
    error?: string;
}) {
    const id = useId();
    const inputRef = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [removed, setRemoved] = useState(false);

    useEffect(() => {
        if (preview) {
            return () => URL.revokeObjectURL(preview);
        }
    }, [preview]);

    const url = preview ?? (removed ? null : currentUrl);

    const remove = (): void => {
        if (inputRef.current) {
            inputRef.current.value = '';
        }

        setPreview(null);
        setRemoved(true);
    };

    return (
        <div className="grid gap-2">
            <Label htmlFor={id}>Profile picture</Label>
            <div className="flex items-center gap-4">
                <div className="relative">
                    <UserAvatar
                        user={{ name: userName, avatar_url: url }}
                        className="size-20 text-2xl"
                    />
                    {url && (
                        <Button
                            type="button"
                            variant="destructive"
                            size="icon"
                            className="absolute -top-1 -right-1 size-6 rounded-full"
                            aria-label="Remove profile picture"
                            onClick={remove}
                        >
                            <X className="size-3" />
                        </Button>
                    )}
                </div>
                <div className="grid gap-2">
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => inputRef.current?.click()}
                    >
                        <Camera />
                        Choose photo
                    </Button>
                    <input
                        ref={inputRef}
                        id={id}
                        type="file"
                        name="avatar"
                        accept="image/jpeg,image/png,image/gif,image/webp"
                        className="hidden"
                        onChange={(event) => {
                            const file = event.target.files?.[0];

                            if (file) {
                                setPreview(URL.createObjectURL(file));
                                setRemoved(false);
                            }
                        }}
                    />
                    {removed && (
                        <input type="hidden" name="remove_avatar" value="1" />
                    )}
                    <p className="text-xs text-muted-foreground">
                        JPG, PNG, GIF or WebP, up to 2 MB.
                    </p>
                </div>
            </div>
            <InputError message={error} />
        </div>
    );
}
