import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { Search } from 'lucide-react';

export function SearchInput({
    value,
    onChange,
    label,
    className,
}: {
    value: string;
    onChange: (value: string) => void;
    /** Used as the placeholder and read by screen readers. */
    label: string;
    className?: string;
}) {
    return (
        <div className={cn('relative w-full', className)}>
            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
                type="search"
                aria-label={label}
                placeholder={label}
                maxLength={100}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                className="pl-9"
            />
        </div>
    );
}
