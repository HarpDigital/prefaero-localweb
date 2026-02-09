"use client"

import * as React from "react"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { searchAirports, type Airport } from "@/lib/airports"
import { Input } from "@/components/ui/input"

interface AirportInputProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
}

export function AirportInput({ value, onChange, placeholder, className }: AirportInputProps) {
  const [open, setOpen] = React.useState(false)
  const [searchQuery, setSearchQuery] = React.useState(value)
  const [filteredAirports, setFilteredAirports] = React.useState<Airport[]>([])
  const inputRef = React.useRef<HTMLInputElement>(null)
  const containerRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    setSearchQuery(value)
  }, [value])

  React.useEffect(() => {
    if (searchQuery.length >= 2) {
      setFilteredAirports(searchAirports(searchQuery))
    } else {
      setFilteredAirports([])
    }
  }, [searchQuery])

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    if (open) {
      document.addEventListener("mousedown", handleClickOutside)
      return () => {
        document.removeEventListener("mousedown", handleClickOutside)
      }
    }
  }, [open])

  const handleInputChange = (newValue: string) => {
    setSearchQuery(newValue)
    onChange(newValue)
    if (newValue.length >= 2) {
      setOpen(true)
    } else {
      setOpen(false)
    }
  }

  const handleSelect = (airport: Airport) => {
    onChange(airport.display)
    setSearchQuery(airport.display)
    setOpen(false)
  }

  return (
    <div ref={containerRef} className="relative">
      <Input
        ref={inputRef}
        type="text"
        placeholder={placeholder}
        value={searchQuery}
        onChange={(e) => handleInputChange(e.target.value)}
        onFocus={() => {
          if (searchQuery.length >= 2) {
            setOpen(true)
          }
        }}
        className={className}
      />
      {open && filteredAirports.length > 0 && (
        <div className="absolute z-50 mt-1 w-full rounded-md border bg-popover p-0 shadow-md">
          <Command>
            <CommandList>
              <CommandGroup>
                {filteredAirports.map((airport) => (
                  <CommandItem
                    key={airport.code}
                    value={airport.display}
                    onSelect={() => handleSelect(airport)}
                    className="cursor-pointer flex items-center"
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4 flex-shrink-0",
                        value === airport.display ? "opacity-100" : "opacity-0"
                      )}
                    />
                    <span className="flex-1">{airport.display}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </div>
      )}
    </div>
  )
}
