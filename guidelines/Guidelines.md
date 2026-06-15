# HomeLane — Brand Guidelines for AI Frontend Generation

> **Purpose:** This document is the single source of truth for AI agents building HomeLane-style frontend UIs. Every visual decision — colors, typography, spacing, components, tone — is defined here so the first generated version closely matches the brand without additional human direction.
>
> **Reference Page:** [https://www.homelane.com/p/complete-home-interiors](https://www.homelane.com/p/complete-home-interiors)

---

## Brand Identity

| Attribute       | Value                                                                 |
|-----------------|-----------------------------------------------------------------------|
| Brand Name      | HomeLane                                                              |
| Tagline         | "Complete Home Interiors. No Running Around."                         |
| Industry        | Home interiors, modular kitchens, interior design services (India)    |
| Target Audience | Indian homeowners — new flats, renovations, move-ins                  |
| Brand Persona   | Confident, reassuring, professional yet approachable                  |
| Legal Entity    | Homevista Decor and Furnishings Private Limited                       |

---

## Logo

| Property       | Value                                                                          |
|----------------|--------------------------------------------------------------------------------|
| Icon           | Red house symbol — simple geometric shape with a roof silhouette               |
| Wordmark       | "HomeLane" — capital H and L, rest lowercase                                   |
| Logo Color     | Brand Red (`#E71C24`) for both icon and text                                   |
| Placement      | Top-left corner of the sticky white header bar                                 |
| Size           | ~150–180 px width                                                              |
| Clear Space    | Minimum of the height of the house icon on all sides                           |
| Link Behavior  | Always links to homepage                                                       |

---

## Color Palette

### Primary Colors

| Role              | Hex         | RGB               | Usage                                                  |
|-------------------|-------------|-------------------|--------------------------------------------------------|
| Brand Red         | `#E71C24`   | `rgb(231, 28, 36)` | Primary CTA buttons, logo, active toggle, selected states |
| White             | `#FFFFFF`   | `rgb(255,255,255)` | Page background, card backgrounds, CTA text            |
| Off-White / Snow  | `#FAFAFA`   | `rgb(250,250,250)` | Alternate section backgrounds, subtle differentiation  |

### Neutral / Text Colors

| Role              | Hex         | RGB               | Usage                                                  |
|-------------------|-------------|-------------------|--------------------------------------------------------|
| Near-Black        | `#222222`   | `rgb(34, 34, 34)`  | Section headings (H2)                                  |
| Dark Gray         | `#212529`   | `rgb(33, 37, 41)`  | Body text                                              |
| Medium Gray       | `#555555`   | —                 | Secondary / descriptive text                           |
| Light Gray        | `#666666`   | —                 | Footer text, muted labels                              |
| Border Gray       | `#DDDDDD`   | —                 | Input field borders, dividers                          |
| Section Divider   | `#F5F5F5`   | —                 | Very light horizontal rule / section separator         |

### Overlay Colors

| Role                    | Value                  | Usage                                       |
|-------------------------|------------------------|---------------------------------------------|
| Dark overlay (light)    | `rgba(0, 0, 0, 0.50)` | Text-on-image sections (moderate contrast)   |
| Dark overlay (medium)   | `rgba(0, 0, 0, 0.60)` | Form-over-image sections                     |
| Dark overlay (heavy)    | `rgba(0, 0, 0, 0.72)` | Hero gradient overlay on left side           |

### Accent Colors (from photography, not UI)

These appear in the interior photography and should guide image selection, not UI elements:

- Warm wood tones (walnut, teak browns)
- Terracotta / rust accents
- Soft beige / cream neutrals
- Dark forest green (kitchen imagery)
- Muted olive tones

### WhatsApp Green

| Role         | Hex       | Usage                              |
|--------------|-----------|------------------------------------|
| WhatsApp     | `#25D366` | Floating WhatsApp CTA button       |

---

## Typography

### Font Stack

```css
font-family: 'Lato', sans-serif;
```

Lato is the **only** typeface used across the entire page — headings, body, buttons, captions. No secondary font.

### Type Scale

| Element              | Size    | Weight | Line-Height | Color                    | Extra                        |
|----------------------|---------|--------|-------------|--------------------------|------------------------------|
| Hero Headline (H1)   | 28 px   | 600    | 38 px       | `#FFFFFF` (white on image)| Scales up to ~48–56 px on large screens |
| Section Heading (H2) | 32 px   | 500    | ~42 px      | `#222222`                | Center-aligned               |
| Subheadline          | 20–24 px| 400–500| ~30 px      | `#FFFFFF` or `#555555`   | Depends on background        |
| Body Text            | 16 px   | 400    | 24 px (1.5) | `#212529`                | Standard paragraph text      |
| Small / Caption      | 14 px   | 400    | 20 px       | `#666666`                | Footer, disclaimers, labels  |
| Button Text          | 16 px   | 700    | —           | `#FFFFFF`                | On red CTA buttons           |
| Form Label           | 14 px   | 400    | —           | `#555555`                | Above input fields           |
| Card Caption         | 16 px   | 400    | 24 px       | `#555555`                | Below carousel images        |

### Typography Rules

1. **One font family** — Lato for everything. Hierarchy is created through weight and size, never a second typeface.
2. **Headings are center-aligned** in section blocks; left-aligned in hero and form contexts.
3. **Body text** uses comfortable 1.5 line-height for readability.
4. **Headlines** use tighter line-height (1.1–1.2) for compactness.
5. **No uppercase transforms** on headings — sentence case / title case only.
6. **CTA button text** is bold (700) to create contrast against the red background.

---

## Spacing System

### Section Spacing

| Context                     | Value          |
|-----------------------------|----------------|
| Section vertical padding    | 80–120 px      |
| Heading to content gap      | 40–60 px       |
| Between cards in carousel   | 20–30 px       |
| Content container max-width | 1200–1400 px   |
| Content side padding        | 60–80 px (desktop), 16–24 px (mobile) |

### Component Spacing

| Context                  | Value          |
|--------------------------|----------------|
| Card internal padding    | 20–40 px       |
| Form card padding        | 30–40 px       |
| Button padding (vertical)| 15–20 px       |
| Button padding (horiz.)  | 30–40 px       |
| Input field padding      | 15 px vertical, 20 px horizontal |
| Icon to label gap        | 12–16 px       |

### White Space Philosophy

Generous, airy layouts. Every section breathes. Content never feels cramped. White space is a primary design tool — it creates visual calm and lets the red CTAs stand out.

---

## Grid & Layout

### Desktop (1200 px +)

| Section Type           | Layout                                     |
|------------------------|--------------------------------------------|
| Hero                   | Full-viewport-width image, left-aligned text overlay |
| Value props            | 4-column icon row                          |
| Carousels              | 3 cards visible, left/right arrow nav      |
| Services grid          | 5 columns × 3 rows (15 items)             |
| Form sections          | Split — left image/text, right form card   |
| Testimonials           | 3-card carousel                            |
| Partner logos           | 6–7 logos in a horizontal carousel         |
| Footer                 | Single row — copyright left, contact right |

### Tablet (768–1199 px)

- Carousels reduce to 2 visible cards
- Service grid becomes 3 columns
- Form sections stack vertically
- Navigation stays simple

### Mobile (< 768 px)

- Carousels show 1 card at a time with swipe
- Service grid becomes 2 columns
- Full-width stacked layout
- Larger touch targets on buttons
- Hero text scales down; CTA remains prominent

### Breakpoints

```css
/* Mobile first */
@media (min-width: 768px)  { /* Tablet */ }
@media (min-width: 1200px) { /* Desktop */ }
```

---

## Components

### Buttons

#### Primary CTA Button

```css
background-color: #E71C24;
color: #FFFFFF;
border: none;
border-radius: 5px;
padding: 15px 30px;
font-family: 'Lato', sans-serif;
font-size: 16px;
font-weight: 700;
cursor: pointer;
display: inline-flex;
align-items: center;
gap: 8px;
```

- Always includes a right-arrow icon (→) after the text
- Some buttons animate a "FREE" badge/sparkle
- Hover state: slightly darker red or subtle scale

#### CTA Button Texts Used

| Button Text                | Context                  |
|----------------------------|--------------------------|
| Book 3D Design Session     | Hero, form sections      |
| Book Free Consultation     | Value props section      |
| Talk to Our Kitchen Expert | Kitchen carousel         |
| Get Free Estimate          | Quote form               |
| Meet a Designer            | Final CTA section        |

All CTAs use **action verbs** (Book, Talk, Get, Meet) and emphasize **"Free"** where applicable.

#### Selection Buttons (Form)

```css
background: #FFFFFF;
border: 1px solid #DDDDDD;
border-radius: 4px;
padding: 10px 15px;
font-size: 16px;
color: #222222;
cursor: pointer;

/* Selected state */
border-color: #E71C24;
color: #E71C24;
```

Used for BHK selection (1 BHK, 2 BHK, 3 BHK, 3+ BHK) and purpose selection (Move In, Rent Out, Renovate).

---

### Cards

#### Carousel Image Card

```
- No visible border
- Slight rounded corners: border-radius 4–8 px
- Image fills 100% width of card
- Caption text below image: 16 px, #555555, left-aligned
- No shadow
- White background
- Clean, minimal
```

#### Testimonial Card

```
- White background
- Subtle box-shadow for depth
- Rounded corners: border-radius 8–12 px
- Padding: 20–30 px
- Structure (top to bottom):
    1. Video thumbnail with centered play button overlay
    2. Quote in quotation marks — 16–18 px
    3. Customer name — bold, 16 px
    4. Location — regular, 14 px, gray
```

#### Form Card

```
- White background
- Prominent box-shadow for elevation
- Rounded corners: border-radius 12–16 px
- Padding: 30–40 px
- Width: 400–500 px (fixed on desktop)
- Contains: heading, input fields, toggle, submit button, privacy text
```

#### Service Icon Card (no visible card)

```
- No border, no shadow, no background
- Centered icon (~60–80 px)
- Label below icon: 16 px, #222222
- Generous spacing around each item
```

---

### Navigation / Header

```css
position: sticky;
top: 0;
z-index: 1000;
background: #FFFFFF;
height: 60–70px;
box-shadow: 0 1px 3px rgba(0,0,0,0.08);
padding: 0 60px;
display: flex;
align-items: center;
```

- **Logo only** — no traditional nav menu on this landing page
- Minimal design to keep focus on conversion
- White background, subtle bottom shadow

---

### Carousels

- **3 cards visible** on desktop (1 on mobile)
- **Navigation:** Left/right gray circle arrows on edges, vertically centered
- Arrow style: Gray circle background, dark arrow icon inside
- Smooth sliding transitions
- Optional auto-play
- Dot indicators for partner logo carousel

---

### Forms

#### Input Fields

```css
background: #FFFFFF;
border: 1px solid #DDDDDD;
border-radius: 4–6px;
padding: 15px 20px;
font-size: 16px;
font-family: 'Lato', sans-serif;
color: #212529;
width: 100%;
```

- Placeholder text: light gray
- Focus state: red or blue border
- Phone field: includes India flag + country code dropdown

#### Toggle Switch

```css
/* Active */
background-color: #E71C24;

/* Inactive */
background-color: #CCCCCC;

/* Smooth transition on toggle */
transition: background-color 0.3s ease;
```

Label: "Send me updates on WhatsApp"

#### Multi-Step Form

- Progress indicator: "STEP 1 OF 2" in small gray text at top
- Button-style selection groups instead of dropdowns
- Full-width red submit button at bottom

---

### Floating WhatsApp Button

```css
position: fixed;
bottom: 20px;
right: 20px;
z-index: 9999;
width: 48–56px;
height: 48–56px;
border-radius: 50%;
background: #25D366;
/* White WhatsApp icon centered */
box-shadow: 0 4px 12px rgba(0,0,0,0.2);
```

Always visible. Accessible on mobile with thumb reach.

---

## Iconography

### Style

- **Line art / outline style** — not filled, not 3D
- **Stroke weight:** consistent ~2–3 px
- **Colors:** Black/dark gray outlines with selective **red accents** (#E71C24)
- **Size:** 60–80 px for feature icons
- **Format:** SVG (scalable, CSS-colorable)
- **Aesthetic:** Minimalist, geometric, professional — not playful or decorative

### Icon Categories

| Category         | Examples                                                         | Style                          |
|------------------|------------------------------------------------------------------|--------------------------------|
| Value prop icons | Calendar-45, Rupee-eye, Badge-10, Calculator                    | Black + red, medium size       |
| Service icons    | Kitchen, Wardrobe, TV unit, Lights, Wallpaper, Paint roller     | Black outlines, red accents    |
| UI icons         | Right arrows (→), Play button, Nav arrows, Phone/Email          | Monochrome, small              |
| Brand icons      | WhatsApp (green), India flag (color)                            | Original brand colors          |

### Icon + Text Rule

Every icon must be paired with a text label — never rely on icon alone for meaning (except universally recognized: WhatsApp, Play, navigation arrows).

---

## Photography Style

### Aesthetic

| Attribute          | Direction                                                      |
|--------------------|----------------------------------------------------------------|
| Quality            | High-resolution, professional interior photography             |
| Lighting           | Natural, warm, well-lit — no harsh shadows                     |
| Color palette      | Neutral + warm accents (beige, cream, wood, terracotta)        |
| Mood               | Aspirational but achievable — real-looking spaces              |
| Style              | Contemporary, modern Indian homes                              |
| Composition        | Well-framed, showing complete rooms                            |
| Aspect ratios      | Hero: 16:9 or wider. Carousel: 4:3 or 16:9. Testimonial: 1:1 or 4:3 |

### Image Categories

1. **Hero / lifestyle** — full-width bedroom/living room shots with gradient overlay for text
2. **Carousel portfolio** — individual room designs (kitchens, living rooms, bedrooms)
3. **Customer testimonials** — real people in their actual homes, candid style
4. **Background images** — dark/moody kitchen or interior shots with overlays for forms
5. **Person images** — HomeLane staff/designers in branded clothing (red blazer, light blue shirt)

### Cultural Relevance

Images should feature:
- **Puja units / pooja corners** — common in Indian homes
- **Modular kitchens** designed for Indian cooking
- **Indian apartment layouts** — BHK configurations
- **Recognizable Indian city apartments** — not Western-style homes

---

## Page Section Blueprint

This is the exact top-to-bottom section order. AI agents should replicate this flow:

### 1. Sticky Header
- White bar, logo top-left, minimal — no nav links

### 2. Hero Section
- Full-viewport background image (modern bedroom interior)
- Left-side gradient overlay (dark, `rgba(0,0,0,0.72)`)
- **Headline:** "Complete Home Interiors. No Running Around." — large, white, bold
- **Subheadline:** "From Design to Move-in — Starting at Just ₹3.5 Lakhs" — white, medium
- **CTA:** "Book 3D Design Session" — red button with arrow icon

### 3. Value Propositions ("Here's Why Homeowners Love HomeLane")
- Center-aligned section heading
- 4-column icon row:
  - Delivery in 45 days* (calendar icon)
  - No Hidden Costs (rupee + eye icon)
  - Flat 10-Year Warranty (badge icon)
  - Easy EMIs (calculator icon)
- Background: person in red blazer on right side
- CTA: "Book Free Consultation"

### 4. Interior Carousel ("End-to-End Interiors — Delivered Seamlessly")
- 3-card image carousel with left/right arrows
- Captioned images of complete room designs

### 5. Kitchen Carousel ("Modular Kitchens Designed for Indian Homes")
- Same carousel layout
- Kitchen-specific designs
- CTA: "Talk to Our Kitchen Expert"

### 6. Living Room Carousel ("Living Rooms That Host Your Happiest Moments")
- Same carousel layout
- Living room designs

### 7. Designer / Lead Form ("600+ Expert Designers, Ready to Bring Your Vision to Life")
- Dark background image (green kitchen with warm lighting)
- Left: large white headline text
- Right: white form card with:
  - "Meet a designer" heading
  - Name input
  - Mobile number with India flag dropdown
  - WhatsApp toggle
  - City dropdown
  - "Book 3D Design Session" CTA
  - Privacy/terms text

### 8. Testimonials ("55000+ Homes Designed with Love")
- Center-aligned heading + descriptive paragraph
- 3-card video testimonial carousel
- Each card: video thumbnail + quote + name + location

### 9. Services Grid ("End-to-End Interior Solutions")
- 5 × 3 grid of service icons with labels
- Services: Modular Kitchen, Storage & Wardrobe, Crockery Units, Space Saving Furniture, TV Units, Study Tables, False Ceiling, Lights, Wallpaper, Wall Paint, Bathroom, Pooja Unit, Foyer Designs, Movable Furniture, Kids Bedroom

### 10. Quote Form ("Want Clarity on Your Interior Budget?")
- Split layout: dark kitchen image left, white form card right
- Multi-step form (Step 1 of 2)
  - BHK selection: 1 BHK | 2 BHK | 3 BHK | 3+ BHK
  - Purpose: Move In | Rent Out | Renovate
  - CTA: "Get Free Estimate"

### 11. Partner Logos ("Our trusted partners")
- Horizontal logo carousel with dot navigation
- Partners: Futura, Franke, Jaquar Group, Ruhe, Philips Home Lighting, Wipro, Asian Paints, Häfele, Ebco, Heritage, Aristo, Everyday

### 12. Final CTA ("Confused Between Styles, Layouts, and Costs?")
- Light gray/beige background
- Left: heading + subheading + "Meet a Designer" red button
- Right: image of person (designer in light blue shirt, pointing)

### 13. Footer
- Single-row, minimal
- Left: "Copyright © Homevista Decor and Furnishings Private Limited. All rights reserved."
- Right: hello@homelane.com | 1800-102-4663
- Background: white/light gray
- Text: #666666, 14 px

---

## Tone of Voice

### Character

| Trait               | Description                                                     |
|---------------------|-----------------------------------------------------------------|
| Confident           | Bold claims backed by numbers (55,000+ homes, 600+ designers)  |
| Reassuring          | Addresses anxiety: "No Running Around", "No Hidden Costs"      |
| Professional        | Clean language, proper grammar, no slang                        |
| Approachable        | Not stiff — uses contractions, direct address ("Your Vision")   |
| Benefit-first       | Leads with what the customer gains, not what HomeLane does      |
| Action-oriented     | Active verbs in CTAs: Book, Talk, Get, Meet                    |

### Writing Rules

1. **Headlines:** Short, impactful. Use periods for weight. "Complete Home Interiors. No Running Around."
2. **Subheadlines:** One sentence elaborating the headline. Include a key number or price point.
3. **CTAs:** Start with a verb. Mention "Free" when applicable. Keep under 5 words.
4. **Testimonial quotes:** Conversational, first-person, authentic-sounding.
5. **Numbers:** Use specific numbers, not rounded (55000+, not "thousands"). Always include "+" suffix.
6. **Punctuation:** Use em dashes (—) for emphasis. Question marks to engage readers. Asterisk (*) for terms.
7. **Formality:** Semi-formal. Professional but not corporate. Like a knowledgeable friend.

### Messaging Pillars

| Pillar                | Key Phrases                                             |
|-----------------------|---------------------------------------------------------|
| Convenience           | "No Running Around", "End-to-End", "From Design to Move-in" |
| Affordability         | "Starting at Just ₹3.5 Lakhs", "Easy EMIs", "No Hidden Costs" |
| Trust                 | "55000+ Homes", "600+ Expert Designers", "10-Year Warranty" |
| Speed                 | "Delivery in 45 days*", "Quote in 30 Seconds"          |
| Indian-ness           | "Designed for Indian Homes", Puja units, BHK terminology |
| Free entry point      | "Free Consultation", "Free 3D Design Session", "Free Quote" |

---

## Animations & Interactions

| Element                | Animation                                            |
|------------------------|------------------------------------------------------|
| Hero CTA              | "FREE" badge rotates/sparkles continuously           |
| Carousels             | Smooth horizontal slide transition on arrow click    |
| Buttons (hover)       | Subtle darkening or scale (1.02)                     |
| Cards (hover)         | Optional slight lift or shadow increase              |
| WhatsApp button       | Subtle pulse or bounce on load                       |
| Form toggle           | Smooth slide animation on toggle switch              |
| Scroll-in sections    | Fade-up as sections enter viewport                   |
| Image loading         | Lazy-loaded with placeholder blur                    |

### Timing

```css
transition: all 0.3s ease;        /* buttons, toggles */
transition: transform 0.5s ease;  /* carousel slides */
animation-duration: 2s;           /* hero badge rotation */
```

---

## Conversion Strategy (UX Pattern Notes)

These patterns are embedded in the design and should be preserved:

1. **Multiple CTAs** — at least one CTA visible at all times while scrolling
2. **Progressive disclosure** — multi-step forms reduce cognitive load
3. **Value before ask** — show portfolio and testimonials before requesting contact info
4. **Social proof sandwich** — numbers (55,000+) → visual proof (testimonials) → trust logos (partners)
5. **Sticky header** — always accessible, keeps brand visible
6. **WhatsApp integration** — low-friction alternative to form submission
7. **Problem → solution framing** — "Confused Between Styles?" → "Meet a designer—free."
8. **Free as a hook** — every form CTA emphasizes free consultation/estimate
9. **Indian localization** — ₹ symbol, BHK terminology, Indian flag in phone input, city selection

---

## CSS Variables (Recommended Implementation)

```css
:root {
  /* Colors */
  --color-brand-red: #E71C24;
  --color-brand-red-hover: #C91820;
  --color-white: #FFFFFF;
  --color-off-white: #FAFAFA;
  --color-text-primary: #212529;
  --color-text-heading: #222222;
  --color-text-secondary: #555555;
  --color-text-muted: #666666;
  --color-border: #DDDDDD;
  --color-divider: #F5F5F5;
  --color-overlay-light: rgba(0, 0, 0, 0.50);
  --color-overlay-medium: rgba(0, 0, 0, 0.60);
  --color-overlay-heavy: rgba(0, 0, 0, 0.72);
  --color-whatsapp: #25D366;

  /* Typography */
  --font-family: 'Lato', sans-serif;
  --font-size-hero: 28px;
  --font-size-h2: 32px;
  --font-size-subhead: 20px;
  --font-size-body: 16px;
  --font-size-small: 14px;
  --font-weight-bold: 700;
  --font-weight-semibold: 600;
  --font-weight-medium: 500;
  --font-weight-regular: 400;
  --line-height-body: 1.5;
  --line-height-heading: 1.3;
  --line-height-hero: 1.35;

  /* Spacing */
  --section-padding: 100px;
  --content-gap: 48px;
  --card-gap: 24px;
  --card-padding: 24px;
  --container-max-width: 1280px;
  --container-padding: 60px;

  /* Borders */
  --radius-small: 4px;
  --radius-medium: 5px;
  --radius-large: 12px;
  --radius-card: 8px;

  /* Shadows */
  --shadow-header: 0 1px 3px rgba(0, 0, 0, 0.08);
  --shadow-card: 0 2px 8px rgba(0, 0, 0, 0.08);
  --shadow-form: 0 4px 24px rgba(0, 0, 0, 0.12);
  --shadow-whatsapp: 0 4px 12px rgba(0, 0, 0, 0.20);

  /* Transitions */
  --transition-fast: 0.3s ease;
  --transition-slide: 0.5s ease;
}
```

---

## Google Fonts Import

```html
<link href="https://fonts.googleapis.com/css2?family=Lato:wght@400;500;600;700&display=swap" rel="stylesheet">
```

---

## Do's and Don'ts

### Do

- Use Brand Red (`#E71C24`) only for CTAs, active states, and the logo — nowhere else
- Keep backgrounds white or off-white — never colored section backgrounds
- Center-align section headings
- Pair every icon with a text label
- Use high-quality, warm-toned interior photography
- Include Indian-specific design elements (Puja units, BHK terminology, ₹ pricing)
- Make CTA buttons prominent and always red with white text
- Maintain generous white space between sections

### Don't

- Use more than one font family — Lato only
- Apply red to body text, backgrounds, or decorative elements
- Use dark/colored page backgrounds (except image overlays)
- Clutter sections — keep information scannable
- Use stock-looking Western home photography
- Make buttons in colors other than red (except selection buttons which are white with red outline when active)
- Add complex navigation — this is a conversion-focused landing page
- Use italic text, all-caps headings, or decorative fonts
