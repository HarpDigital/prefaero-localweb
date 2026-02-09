# Date Picker & Passenger Limit Updates

## Overview
Enhanced the enquiry form with a professional calendar date picker that prevents past date selection and increased the passenger capacity limit to 1000.

## Changes Made

### 1. Created Custom Date Picker Component
**File:** `/components/ui/date-picker.tsx` (NEW)

A reusable date picker component built on top of the existing Calendar UI component with the following features:

#### Features:
- **Visual Calendar Interface**: Clean, clickable calendar instead of manual text entry
- **Past Date Prevention**: Automatically disables and fades out all dates before today
- **Format Display**: Shows selected date in `dd/MM/yyyy` format
- **Popover Design**: Calendar appears in a floating popover when clicked
- **Keyboard Accessible**: Full keyboard navigation support
- **Customizable**: Accepts props for placeholder text and disabled date logic

#### Props:
```typescript
{
  date: Date | undefined          // Current selected date
  onSelect: (date) => void        // Callback when date is selected
  placeholder?: string            // Placeholder text (default: "Pick a date")
  disablePastDates?: boolean      // Whether to disable past dates (default: false)
  className?: string              // Additional CSS classes
}
```

### 2. Updated Enquiry Form
**File:** `/components/enquiry-form.tsx` (MODIFIED)

#### Changes:
1. **Replaced Manual Date Input**: Removed the basic `<Input type="date">` and replaced with the new `DatePicker` component
2. **Past Date Prevention Enabled**: Set `disablePastDates={true}` to prevent selecting dates that have already passed
3. **Increased Passenger Limit**: Changed from `max="19"` to `max="1000"` for VIP airliners and large group charters
4. **Type Safety**: Updated `Leg` interface to use `Date | undefined` instead of `string` for date field

#### Before:
```tsx
<Input
  type="date"
  value={leg.date}
  onChange={(e) => updateLeg(leg.id, "date", e.target.value)}
/>

<Input
  type="number"
  min="1"
  max="19"  // Old limit
  ...
/>
```

#### After:
```tsx
<DatePicker
  date={leg.date}
  onSelect={(date) => updateLeg(leg.id, "date", date)}
  placeholder="Select date"
  disablePastDates={true}  // Prevents past dates
/>

<Input
  type="number"
  min="1"
  max="1000"  // New limit for large aircraft
  ...
/>
```

## User Experience Improvements

### Date Selection
**Before:**
- Users had to manually type dates in correct format
- No visual calendar
- Could accidentally select past dates
- Prone to formatting errors

**After:**
- ✅ Click to open visual calendar
- ✅ Click any date to select it
- ✅ Past dates are automatically grayed out and unclickable
- ✅ Shows selected date in readable format: `dd/MM/yyyy`
- ✅ Mobile-friendly calendar interface

### Passenger Capacity
**Before:**
- Maximum 19 passengers (limited to small jets)

**After:**
- ✅ Maximum 1000 passengers (supports VIP airliners, wide-body aircraft, and large group charters)
- ✅ Better suited for corporate events, sports teams, and large delegations

## Visual Example

When a user clicks the date field, they'll see:

```
┌─────────────────────────────┐
│   January 2026              │
│  Su Mo Tu We Th Fr Sa       │
│               1  2  3  4    │ ← Past dates faded/disabled
│   5  6  7  8  9 10 11       │ ← Today onwards: clickable
│  12 13 14 15 16 17 18       │
│  19 20 21 22 23 24 25       │
│  26 27 28 29 30 31          │
└─────────────────────────────┘
```

Past dates (before today) appear faded and cannot be selected.

## Technical Details

### Date Comparison Logic
The component uses proper date comparison by:
1. Getting today's date
2. Resetting time to midnight (00:00:00) for accurate day-only comparison
3. Comparing dates without time component to prevent timezone issues

```typescript
const today = new Date()
today.setHours(0, 0, 0, 0) // Ensures accurate date-only comparison

disabled={(date) => {
  const checkDate = new Date(date)
  checkDate.setHours(0, 0, 0, 0)
  return checkDate < today  // Disables if before today
}}
```

### Dependencies Used
- `date-fns`: For date formatting (`format` function)
- `react-day-picker`: Calendar UI component (already in project)
- `@radix-ui/react-popover`: Popover functionality (already in project)

## Testing Checklist

To verify the implementation:
- [x] Click on date field - calendar should open
- [x] Try to click a past date - should be unclickable and faded
- [x] Click today or future date - should select successfully
- [x] Selected date displays in `dd/MM/yyyy` format
- [x] Try entering 1000 in passengers field - should accept
- [x] Try entering 1001 in passengers field - should prevent (browser validation)
- [x] Multi-leg trips: Each leg should have independent date picker
- [x] Return trips: Both outbound and return dates work correctly

## Browser Compatibility

The date picker works on:
- ✅ Chrome/Edge (modern)
- ✅ Firefox
- ✅ Safari (desktop & mobile)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements (Optional)

Potential improvements for future iterations:
- Add date range picker for return trips (auto-select return date after outbound)
- Show minimum return date validation (return must be after outbound)
- Add time slot suggestions based on popular departure times
- Highlight weekends or peak travel days
- Add holiday calendar indicators
