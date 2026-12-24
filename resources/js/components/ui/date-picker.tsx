import { format, parseISO } from "date-fns"
import { CalendarIcon, X } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"

interface DatePickerProps {
  /** Date as "yyyy-MM-dd", the format used by <input type="date"> and Laravel. */
  value?: string | null
  onChange?: (date: string | null) => void
  placeholder?: string
  className?: string
  disabled?: boolean
  clearable?: boolean
}

function DatePicker({
  value,
  onChange,
  placeholder = "Pick a date",
  className,
  disabled = false,
  clearable = true,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false)

  // parseISO keeps the local day; new Date("yyyy-MM-dd") would read it as UTC.
  const date = value ? parseISO(value) : undefined
  const canClear = clearable && !disabled && date !== undefined

  return (
    <div className={cn("relative", className)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="outline"
            disabled={disabled}
            className={cn(
              "w-full justify-start text-left font-normal",
              !date && "text-muted-foreground",
              canClear && "pr-9"
            )}
          >
            <CalendarIcon />
            {date ? format(date, "dd/MM/yyyy") : placeholder}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            defaultMonth={date}
            onSelect={(selected) => {
              onChange?.(selected ? format(selected, "yyyy-MM-dd") : null)
              setOpen(false)
            }}
            autoFocus
          />
        </PopoverContent>
      </Popover>
      {canClear && (
        <button
          type="button"
          aria-label={`Clear ${placeholder.toLowerCase()}`}
          onClick={() => onChange?.(null)}
          className="text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 absolute inset-y-0 right-0 flex items-center rounded-r-md px-3 outline-none focus-visible:ring-[3px]"
        >
          <X className="size-4" />
        </button>
      )}
    </div>
  )
}

export { DatePicker }
