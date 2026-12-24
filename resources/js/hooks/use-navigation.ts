import { navigation } from '@/config/navigation';
import { useAuth } from '@/hooks/use-auth';
import type { NavGroup } from '@/types';

/**
 * The main menu without the items the user has no permission for.
 */
export function useNavigation(): NavGroup[] {
    const { can } = useAuth();

    return navigation
        .map((group) => ({
            ...group,
            items: group.items.filter(
                ({ permission }) => !permission || can(permission),
            ),
        }))
        .filter((group) => group.items.length > 0);
}
