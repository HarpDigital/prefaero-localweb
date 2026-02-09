"use client"

import * as React from "react"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Airport, searchAirports, getCountryFlag } from "@/lib/airports-data"

interface AirportInputProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
}

export function AirportInput({
  value,
  onChange,
  placeholder = "Enter airport or location",
  className,
}: AirportInputProps) {
  const [isOpen, setIsOpen] = React.useState(false)
  const [inputValue, setInputValue] = React.useState(value)
  const [filteredAirports, setFilteredAirports] = React.useState<Airport[]>([])
  const [selectedIndex, setSelectedIndex] = React.useState(-1)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const dropdownRef = React.useRef<HTMLDivElement>(null)

  // Update internal state when external value changes
  React.useEffect(() => {
    setInputValue(value)
  }, [value])

  // Search airports when input changes
  React.useEffect(() => {
    if (inputValue.trim().length > 0) {
      const results = searchAirports(inputValue, 10)
      setFilteredAirports(results)
      setIsOpen(results.length > 0)
      setSelectedIndex(-1)
    } else {
      setFilteredAirports([])
      setIsOpen(false)
    }
  }, [inputValue])

  // Handle click outside to close dropdown
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value
    setInputValue(newValue)
    onChange(newValue)
  }

  const handleSelectAirport = (airport: Airport) => {
    const formattedValue = `${airport.city} (${airport.code})`
    setInputValue(formattedValue)
    onChange(formattedValue)
    setIsOpen(false)
    setSelectedIndex(-1)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen || filteredAirports.length === 0) return

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault()
        setSelectedIndex((prev) =>
          prev < filteredAirports.length - 1 ? prev + 1 : prev
        )
        break
      case "ArrowUp":
        e.preventDefault()
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1))
        break
      case "Enter":
        e.preventDefault()
        if (selectedIndex >= 0 && selectedIndex < filteredAirports.length) {
          handleSelectAirport(filteredAirports[selectedIndex])
        } else {
          // Allow free-form entry
          setIsOpen(false)
        }
        break
      case "Escape":
        e.preventDefault()
        setIsOpen(false)
        setSelectedIndex(-1)
        break
    }
  }

  const handleFocus = () => {
    if (inputValue.trim().length > 0 && filteredAirports.length > 0) {
      setIsOpen(true)
    }
  }

  return (
    <div className="relative">
      <Input
        ref={inputRef}
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        onFocus={handleFocus}
        placeholder={placeholder}
        className={className}
        autoComplete="off"
      />

      {isOpen && filteredAirports.length > 0 && (
        <div
          ref={dropdownRef}
          className="absolute z-50 mt-1 max-h-[300px] w-full overflow-auto rounded-md border border-input bg-popover shadow-lg"
        >
          <div className="p-1">
            {filteredAirports.map((airport, index) => (
              <button
                key={`${airport.code}-${airport.city}`}
                type="button"
                onClick={() => handleSelectAirport(airport)}
                onMouseEnter={() => setSelectedIndex(index)}
                className={cn(
                  "relative flex w-full cursor-pointer items-center gap-3 rounded-sm px-3 py-2.5 text-sm outline-none transition-colors",
                  "hover:bg-accent hover:text-accent-foreground",
                  selectedIndex === index && "bg-accent text-accent-foreground"
                )}
              >
                <span className="text-lg leading-none" aria-hidden="true">
                  {getCountryFlag(airport.countryCode)}
                </span>
                <div className="flex flex-1 flex-col items-start gap-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{airport.city}</span>
                    <span className="text-xs text-muted-foreground">
                      ({airport.code})
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {airport.name}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
