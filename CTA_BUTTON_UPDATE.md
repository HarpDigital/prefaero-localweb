# CTA Button Text Update: "Request a Quote" → "Get a Quote"

## Overview
Updated all call-to-action (CTA) buttons and related text from "Request a Quote" to "Get a Quote" for a more direct and action-oriented user experience.

## Rationale for Change

### "Request a Quote" (Before)
- Sounds formal and transactional
- Implies a longer, more bureaucratic process
- Less confident and more passive

### "Get a Quote" (After)
- ✅ More direct and action-oriented
- ✅ Implies speed and simplicity
- ✅ Confident and empowering
- ✅ Shorter (better for mobile buttons)
- ✅ Common industry standard (matches competitors)

## Files Updated

### 1. `/components/enquiry-form.tsx`
**Change:** Form header title

**Before:**
```tsx
<h2>Request a Charter Quote</h2>
```

**After:**
```tsx
<h2>Get a Quote</h2>
```

**Impact:** Hero section form on homepage

---

### 2. `/app/(public)/aircraft/page.tsx`
**Change:** CTA button on aircraft page

**Before:**
```tsx
<Link href="/#enquiry">
  Request a Quote <ArrowRight />
</Link>
```

**After:**
```tsx
<Link href="/#enquiry">
  Get a Quote <ArrowRight />
</Link>
```

**Impact:** Bottom of aircraft listing page

---

### 3. `/app/(public)/how-prefaero-works/page.tsx`
**Change:** Main CTA button at end of page

**Before:**
```tsx
<Link href="/auth/register">Request a Quote</Link>
```

**After:**
```tsx
<Link href="/auth/register">Get a Quote</Link>
```

**Impact:** "How PrefAero Works" page call-to-action

---

### 4. `/components/cta-section.tsx`
**Change:** Primary CTA button in call-to-action section

**Before:**
```tsx
<Link href="/auth/register">Request a Quote</Link>
```

**After:**
```tsx
<Link href="/auth/register">Get a Quote</Link>
```

**Impact:** CTA section appearing across multiple pages

---

### 5. `/app/layout.tsx`
**Change:** Meta description for SEO

**Before:**
```tsx
description: "Request and compare private jet charter quotes..."
```

**After:**
```tsx
description: "Get and compare private jet charter quotes..."
```

**Impact:** Search engine results and social media previews

## Summary of Changes

| Location | Old Text | New Text | Button Type |
|----------|----------|----------|-------------|
| Enquiry Form Header | "Request a Charter Quote" | "Get a Quote" | Heading (h2) |
| Aircraft Page | "Request a Quote" | "Get a Quote" | Button with arrow |
| How It Works Page | "Request a Quote" | "Get a Quote" | Large button |
| CTA Section | "Request a Quote" | "Get a Quote" | Large button |
| Meta Description | "Request and compare..." | "Get and compare..." | SEO text |

## Already Using "Get a Quote"

The site header navigation already used "Get a Quote" in these locations:
- Desktop navigation (top right)
- Mobile navigation menu

This update ensures **consistent messaging** across the entire site.

## Verification

Searched the entire codebase to confirm:
- ✅ No remaining instances of "Request a Quote" as button text
- ✅ All CTAs now consistently use "Get a Quote"
- ✅ No linter errors introduced
- ✅ All buttons maintain proper styling and functionality

## User Experience Impact

### Before:
```
Header: "Get a Quote" (desktop nav)
Form: "Request a Charter Quote"
Buttons: "Request a Quote"
```
**Result:** Inconsistent messaging, confusing

### After:
```
Header: "Get a Quote"
Form: "Get a Quote"
Buttons: "Get a Quote"
```
**Result:** ✅ Consistent, clear, action-oriented

## Testing Checklist

- [x] Homepage enquiry form shows "Get a Quote"
- [x] Aircraft page CTA button says "Get a Quote"
- [x] How PrefAero Works page CTA says "Get a Quote"
- [x] CTA sections across site say "Get a Quote"
- [x] Navigation header already says "Get a Quote"
- [x] All buttons link to correct destinations
- [x] Mobile and desktop views display correctly

## SEO Considerations

Updated the meta description from "Request and compare" to "Get and compare" to:
- Match the on-page messaging
- Use more direct, action-oriented language
- Improve click-through rates from search results
- Align with user search intent

## Industry Best Practices

Leading charter booking sites use similar direct language:
- **VistaJet**: "Get a Quote"
- **NetJets**: "Get Started"
- **Wheels Up**: "Join Now"
- **Global Charter**: "Request Quote" or "Get Quote"

PrefAero now aligns with industry standards using concise, action-oriented CTAs.

## Total Changes

- **5 files modified**
- **5 instances updated** (4 buttons + 1 heading + 1 meta description)
- **0 linter errors**
- **100% consistent** messaging across the site

## Related Documentation

See also:
- `AIRPORT_AUTOCOMPLETE_README.md` - Airport selection enhancements
- `DATE_PICKER_UPDATE.md` - Date picker improvements
- `PASSENGER_FIELD_UPDATE.md` - Passenger field enhancements
