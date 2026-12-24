import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { useState } from 'react';

/**
 * A list of checkboxes that submits the selected options as an array.
 */
export function CheckboxList({
    legend,
    name,
    options,
    defaultValue = [],
    emptyMessage,
}: {
    legend: string;
    /** Field name without brackets, such as "roles". */
    name: string;
    options: string[];
    defaultValue?: string[];
    emptyMessage: string;
}) {
    const [selected, setSelected] = useState(defaultValue);

    const toggle = (option: string, checked: boolean): void =>
        setSelected(
            checked
                ? [...selected, option]
                : selected.filter((value) => value !== option),
        );

    return (
        <fieldset className="grid gap-2">
            <div className="flex items-center justify-between">
                <legend className="contents text-sm leading-none font-medium">
                    {legend}
                </legend>
                {options.length > 1 && (
                    <div className="flex gap-3">
                        <Button
                            type="button"
                            variant="link"
                            size="sm"
                            className="h-auto p-0"
                            onClick={() => setSelected(options)}
                        >
                            Select all
                        </Button>
                        <Button
                            type="button"
                            variant="link"
                            size="sm"
                            className="h-auto p-0"
                            onClick={() => setSelected([])}
                        >
                            Clear
                        </Button>
                    </div>
                )}
            </div>
            {options.length > 0 ? (
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {options.map((option) => (
                        <label
                            key={option}
                            className="flex cursor-pointer items-center gap-3 rounded-lg border p-3 text-sm font-medium hover:bg-accent"
                        >
                            <Checkbox
                                name={`${name}[]`}
                                value={option}
                                checked={selected.includes(option)}
                                onCheckedChange={(checked) =>
                                    toggle(option, checked === true)
                                }
                            />
                            {option}
                        </label>
                    ))}
                </div>
            ) : (
                <p className="text-sm text-muted-foreground">{emptyMessage}</p>
            )}
        </fieldset>
    );
}
