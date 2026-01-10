import { format } from 'date-fns';
import { CalendarIcon, X } from 'lucide-react';
import * as React from 'react';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

interface DatePickerProps {
    value?: Date | string;
    onChange?: (date: Date | undefined) => void;
    placeholder?: string;
    className?: string;
    disabled?: boolean;
    clearable?: boolean;
}

export function DatePicker({
    value,
    onChange,
    placeholder = 'Pick a date',
    className,
    disabled = false,
    clearable = true,
}: DatePickerProps) {
    const [open, setOpen] = React.useState(false);

    const dateValue = React.useMemo(() => {
        if (!value) return undefined;
        if (value instanceof Date) return value;
        if (typeof value === 'string' && value) return new Date(value);
        return undefined;
    }, [value]);

    const handleSelect = (date: Date | undefined) => {
        onChange?.(date);
        setOpen(false);
    };

    const handleClear = (e: React.MouseEvent) => {
        e.stopPropagation();
        onChange?.(undefined);
    };

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    disabled={disabled}
                    className={cn(
                        'justify-start text-left font-normal',
                        !dateValue && 'text-muted-foreground',
                        className
                    )}
                >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dateValue ? format(dateValue, 'dd/MM/yyyy') : <span>{placeholder}</span>}
                    {clearable && dateValue && (
                        <X
                            className="ml-auto h-4 w-4 opacity-50 hover:opacity-100"
                            onClick={handleClear}
                        />
                    )}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                    mode="single"
                    selected={dateValue}
                    onSelect={handleSelect}
                    initialFocus
                />
            </PopoverContent>
        </Popover>
    );
}

interface DateRangePickerProps {
    fromValue?: Date | string;
    toValue?: Date | string;
    onFromChange?: (date: Date | undefined) => void;
    onToChange?: (date: Date | undefined) => void;
    fromPlaceholder?: string;
    toPlaceholder?: string;
    className?: string;
    disabled?: boolean;
}

export function DateRangePicker({
    fromValue,
    toValue,
    onFromChange,
    onToChange,
    fromPlaceholder = 'From',
    toPlaceholder = 'To',
    className,
    disabled = false,
}: DateRangePickerProps) {
    return (
        <div className={cn('flex items-center gap-2', className)}>
            <DatePicker
                value={fromValue}
                onChange={onFromChange}
                placeholder={fromPlaceholder}
                disabled={disabled}
                className="w-[140px]"
            />
            <span className="text-muted-foreground text-sm">to</span>
            <DatePicker
                value={toValue}
                onChange={onToChange}
                placeholder={toPlaceholder}
                disabled={disabled}
                className="w-[140px]"
            />
        </div>
    );
}
