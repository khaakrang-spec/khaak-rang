import * as React from "react"
import * as SelectPrimitive from "@radix-ui/react-select"
import { Check, ChevronDown } from "lucide-react"
import ReactCountryFlag from 'react-country-flag'
import { cn } from "@/lib/utils"

const Select = SelectPrimitive.Root
const SelectGroup = SelectPrimitive.Group
const SelectValue = SelectPrimitive.Value

const SelectTrigger = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger> & {
    showLabel?: boolean
  }
>(({ className, children, showLabel = false, ...props }, ref) => (
  <SelectPrimitive.Trigger
    ref={ref}
    className={cn(
      "flex h-8 items-center justify-between gap-2 bg-transparent p-0 text-sm",
      "focus:outline-none focus:ring-0 focus:ring-offset-0",
      "data-[state=open]:bg-gray-100 rounded-sm",
      className
    )}
    {...props}
  >
    <div className="flex items-center gap-2">
      {showLabel && (
        <span className="text-xs text-gray-500 whitespace-nowrap">
          {props['aria-label']}
        </span>
      )}
      {children}
      <ChevronDown className="h-3 w-3 opacity-70" />
    </div>
  </SelectPrimitive.Trigger>
))
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName

const SelectContent = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, children, position = "popper", ...props }, ref) => (
  <SelectPrimitive.Portal>
    <SelectPrimitive.Content
      ref={ref}
      className={cn(
        "relative z-50 min-w-[180px] overflow-hidden rounded-md border bg-white shadow-md",
        "animate-in fade-in-80",
        position === "popper" && "translate-y-1",
        className
      )}
      position={position}
      {...props}
    >
      <SelectPrimitive.Viewport
        className={cn(
          "p-1",
          position === "popper" &&
            "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"
        )}
      >
        {children}
      </SelectPrimitive.Viewport>
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>
))
SelectContent.displayName = SelectPrimitive.Content.displayName

const SelectItem = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item
    ref={ref}
    className={cn(
      "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none",
      "focus:bg-gray-100 focus:text-gray-900",
      "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    )}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <SelectPrimitive.ItemIndicator>
        <Check className="h-4 w-4" />
      </SelectPrimitive.ItemIndicator>
    </span>
    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
  </SelectPrimitive.Item>
))
SelectItem.displayName = SelectPrimitive.Item.displayName

const CountrySelectItem = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item> & {
    countryCode: string
  }
>(({ countryCode, className, children, ...props }, ref) => (
  <SelectItem
    ref={ref}
    className={cn("flex items-center gap-2", className)}
    {...props}
  >
    <ReactCountryFlag 
      countryCode={countryCode} 
      svg 
      style={{ width: '1em', height: '1em' }}
      className="shrink-0"
    />
    <span>{children}</span>
  </SelectItem>
))
CountrySelectItem.displayName = "CountrySelectItem"

const CurrencySelectItem = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item> & {
    countryName: string
  }
>(({ countryName, className, children, ...props }, ref) => (
  <SelectItem
    ref={ref}
    className={cn("flex flex-col", className)}
    {...props}
  >
    <span className="font-medium">{children}</span>
    <span className="text-xs text-gray-500">{countryName}</span>
  </SelectItem>
))
CurrencySelectItem.displayName = "CurrencySelectItem"

export {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectItem,
  CountrySelectItem,
  CurrencySelectItem,
}