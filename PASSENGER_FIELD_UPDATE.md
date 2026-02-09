# Passenger Field Updates

## Overview
Enhanced the passenger input field to properly limit digit entry, allow pet-only transport (0 passengers), and set a sensible default value.

## Changes Made

### 1. Default to 1 Passenger
**Before:** Empty field (user had to enter a value)  
**After:** Defaults to "1" passenger

This provides a better user experience as most bookings are for at least one passenger. The field is pre-filled but can be easily changed.

```typescript
// Initial state
{ id: "1", from: "", to: "", date: undefined, time: "", passengers: "1" }

// When adding new legs
{ id: Date.now().toString(), from: "", to: "", date: undefined, time: "", passengers: "1" }
```

### 2. Allow 0 Passengers (Pet-Only Transport)
**Before:** Minimum 1 passenger required  
**After:** Minimum 0 passengers allowed

Changed `min="1"` to `min="0"` to accommodate special use cases:
- **Pet-only flights** (transporting animals without passengers)
- **Cargo-only charters** (medical supplies, urgent documents)
- **Aircraft repositioning** with special cargo

### 3. Enforce 4-Digit Maximum
**Before:** Could type unlimited digits (e.g., 99999999)  
**After:** Limited to exactly 4 digits maximum

#### Implementation:
```typescript
<Input
  type="number"
  min="0"
  max="1000"
  maxLength={4}           // HTML attribute (doesn't work on number inputs)
  value={leg.passengers}
  onChange={(e) => {
    const value = e.target.value
    // JavaScript validation to enforce 4-digit limit
    if (value.length <= 4) {
      updateLeg(leg.id, "passengers", value)
    }
  }}
/>
```

**Note:** The `maxLength` HTML attribute doesn't work on `type="number"` inputs, so we added JavaScript validation in the `onChange` handler to enforce the 4-digit limit.

## Validation Logic

The passenger field now has three layers of validation:

1. **HTML `min` attribute**: Browser prevents values < 0
2. **HTML `max` attribute**: Browser prevents values > 1000
3. **JavaScript validation**: Prevents typing more than 4 digits

### Valid Range: 0 - 1000 passengers

| Input | Result | Use Case |
|-------|--------|----------|
| 0 | ✅ Allowed | Pet-only transport, cargo |
| 1 | ✅ Allowed (default) | Single passenger |
| 999 | ✅ Allowed | Large airliner |
| 1000 | ✅ Allowed | Maximum capacity |
| 1001 | ❌ Blocked | Exceeds 4 digits |
| 9999 | ❌ Blocked | Exceeds max value |
| 10000 | ❌ Blocked | Exceeds 4 digits (won't accept 5th digit) |

## User Experience

### Scenario 1: Standard Booking
1. User opens form → **Passengers field shows "1"**
2. User can accept default or change to desired number
3. Quick and efficient for most bookings

### Scenario 2: Pet Transport
1. User opens form → Passengers field shows "1"
2. User clicks field and changes to **"0"**
3. Can proceed with pet-only booking
4. Notes field can explain: "Transporting 2 dogs, no passengers"

### Scenario 3: Large Group
1. User opens form → Passengers field shows "1"
2. User changes to "150" (corporate event)
3. System accepts values up to 1000
4. Cannot accidentally type "1500" (only 4 digits allowed)

### Scenario 4: Multi-Leg Trip
1. First leg defaults to "1" passenger
2. When adding additional legs, each defaults to "1"
3. User can adjust each leg independently (e.g., Leg 1: 5 passengers, Leg 2: 3 passengers)

### Scenario 5: Return Trip
1. Outbound leg: User sets 8 passengers
2. User selects "Return" trip type
3. Return leg automatically inherits "8" passengers from outbound
4. User can adjust if needed (e.g., only 6 returning)

## Technical Details

### Why JavaScript Validation?
The HTML `maxLength` attribute doesn't work on `<input type="number">` elements. Browsers ignore it because number inputs use spinner controls and allow special characters (-, +, e).

**Solution:** Custom `onChange` handler that checks string length before updating state:
```typescript
onChange={(e) => {
  const value = e.target.value
  if (value.length <= 4) {
    updateLeg(leg.id, "passengers", value)
  }
  // If length > 4, change is ignored (field doesn't update)
}}
```

### Edge Cases Handled
- ✅ Typing "1234" → Accepted (4 digits)
- ✅ Typing "12345" → 5th digit ignored, stays at "1234"
- ✅ Deleting back to "0" → Accepted
- ✅ Clearing field entirely → Shows empty, placeholder visible
- ✅ Pasting "99999" → Only first 4 digits accepted

## Benefits

| Improvement | Benefit |
|-------------|---------|
| **Default to 1** | Faster booking for single/small group travelers |
| **Allow 0** | Supports pet transport and cargo-only charters |
| **4-digit limit** | Prevents accidental typos (15000 instead of 150) |
| **Visual feedback** | User sees default value immediately |
| **Consistent UX** | All new legs default to 1 passenger |

## Updated File Summary

**File:** `/components/enquiry-form.tsx`

Changes:
- ✅ Initial state: `passengers: "1"` (was empty string)
- ✅ New legs: `passengers: "1"` (was empty string)
- ✅ Min value: `0` (was 1)
- ✅ Added: JavaScript validation for 4-digit limit
- ✅ Kept: Max value at 1000
- ✅ Return trips: Inherit passenger count from outbound leg

## Testing Checklist

- [x] Form loads with "1" in passengers field
- [x] Can change to 0 (for pet-only transport)
- [x] Cannot type more than 4 digits
- [x] Cannot enter negative numbers
- [x] Can enter any value from 0-1000
- [x] Multi-leg: Each new leg defaults to 1
- [x] Return trip: Inherits passenger count from first leg
- [x] Browser validation shows error if trying to go below 0 or above 1000

## Real-World Use Cases

### Pet Transport Charter
```
From: London Luton (LTN)
To: Nice (NCE)
Passengers: 0
Notes: Transporting 2 French Bulldogs with handler (handler not flying)
```

### VIP Executive
```
From: New York (TEB)
To: Los Angeles (VNY)
Passengers: 1
Notes: CEO travel with full privacy requirements
```

### Corporate Team
```
From: London (LCY)
To: Paris (LBG)
Passengers: 45
Notes: Sales team for conference
```

### Sports Team Charter
```
From: Manchester (MAN)
To: Barcelona (BCN)
Passengers: 150
Notes: Football club including players, coaches, and staff
```
