import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { User } from '@/types';

const getInitials = (name: string): string => {
    const words = name.trim().split(/\s+/);
    const first = words[0]?.charAt(0) ?? '';
    const last = words.length > 1 ? words[words.length - 1].charAt(0) : '';

    return (first + last).toUpperCase();
};

export function UserAvatar({
    user,
    className,
}: {
    user: Pick<User, 'name' | 'avatar_url'>;
    className?: string;
}) {
    return (
        <Avatar className={className}>
            {user.avatar_url && (
                <AvatarImage
                    src={user.avatar_url}
                    alt=""
                    className="object-cover"
                />
            )}
            <AvatarFallback className="bg-neutral-200 text-black dark:bg-neutral-700 dark:text-white">
                {getInitials(user.name)}
            </AvatarFallback>
        </Avatar>
    );
}
