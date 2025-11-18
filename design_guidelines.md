# Medical Prescription Digitization Platform - Design Guidelines

## Design Approach
**Reference-Based Approach**: Healthcare + SaaS hybrid inspired by Stripe's clarity, Linear's precision, and healthcare platforms like Epic/Cerner. Emphasize trust, safety, and medical-grade professionalism.

## Core Design Principles
- **Trust First**: Every element communicates reliability, security, and medical compliance
- **Clinical Clarity**: Clean, high-contrast layouts with medical-grade readability
- **Safety Emphasis**: Highlight LASA protection and error prevention throughout

## Typography
- **Primary Font**: Inter or similar medical-safe sans-serif via Google Fonts
- **Hierarchy**:
  - Hero H1: 3.5rem (56px) font-bold, tight leading
  - Section Headers: 2.5rem (40px) font-bold
  - Feature Titles: 1.5rem (24px) font-semibold
  - Body: 1.125rem (18px) font-normal for maximum readability
  - Small/Caption: 0.875rem (14px) for metadata

## Layout System
- **Spacing Units**: Tailwind 4, 8, 12, 16, 20, 24 (focus on 8, 16, 24 for consistency)
- **Container**: max-w-7xl with px-4 md:px-8 responsive padding
- **Section Padding**: py-16 md:py-24 for vertical rhythm
- **Grid System**: 12-column grid, features use 3-column on desktop, stack on mobile

## Component Library

### Navigation (Sticky)
- Clean white background with subtle shadow on scroll
- Logo left, menu center/right, "Request Demo" CTA button right with accent color
- Mobile: Hamburger menu with smooth slide-in drawer

### Hero Section
- **Large hero image**: Medical professional with tablet/prescription, AI visualization overlay, or doctor-patient interaction showing technology integration (right side 50% width on desktop)
- Left side: Headline + subtitle + dual CTAs stacked vertically
- Trust badges row below CTAs (HIPAA, 256-bit encryption, 99% accuracy icons)
- Height: 85vh minimum with proper content centering

### Features Section (Icon-Based Cards)
- 4 cards in 2x2 grid (mobile: stack)
- Each card: Large medical icon top, title, 2-3 line description
- Rounded corners (rounded-xl), soft shadows
- Icons: Use Heroicons (medical-themed: document-check, shield-check, server, cpu-chip)
- Cards have subtle hover lift effect

### How It Works (Visual Flow)
- Horizontal 4-step process on desktop, vertical on mobile
- Step indicators: Numbered circles (1-4) connected by progress line
- Each step: Icon, title, brief description
- Include simple illustration/graphic showing prescription → AI → output flow

### Testimonials
- 3-column grid of testimonial cards
- Include: Doctor/pharmacist photo (circular), quote, name, title, hospital
- 5-star ratings displayed
- Partner logos section below (6-8 logos, grayscale with hover color)

### Pricing Section
- 3 pricing tiers side-by-side cards (stack on mobile)
- Cards: Title, price (large), feature list with checkmarks, CTA button
- Middle tier (Business) elevated/highlighted with accent border
- Feature comparison table below cards

### Footer
- 4-column layout: About, Products, Support, Legal
- Newsletter signup with input + button
- Social icons (LinkedIn, Twitter, YouTube) bottom right
- Medical compliance note (HIPAA, SOC 2) with badges

## Color Palette
- **Primary Blue**: #0B6E99 (buttons, headers, links)
- **Medical Green**: #0A8E75 (accents, success states)
- **Background**: #FFFFFF (main), #F8FAFB (section alternates)
- **Light Accents**: #E5F7FF (card backgrounds), #F7FFFB (subtle highlights)
- **Safety Highlight**: #FDBB2D (LASA feature emphasis, warnings)
- **Neutral**: #C4D7E0 (borders, dividers)
- **Text**: #1F2937 (primary), #6B7280 (secondary)

## Images
1. **Hero Image**: Professional medical setting - doctor reviewing digital prescription on tablet with patient visible, modern clinic background. Convey trust and technology integration. Position right side, 50% width on desktop.
2. **How It Works Graphics**: Simple icon-style illustrations for each step (prescription paper, AI brain/circuit, shield check, digital document)
3. **Testimonial Photos**: Professional headshots of doctors/pharmacists (use placeholder services initially)
4. **Partner Logos**: Hospital and pharmacy system logos in grayscale

## Key Interactions
- Smooth scroll behavior for anchor links
- Subtle card hover elevations (shadow increase)
- CTA buttons: Primary (blue bg) and secondary (outline) with standard hover states
- Trust badges: Slight scale on hover
- Mobile menu: Slide-in from right with backdrop blur

## Accessibility
- High contrast ratios (WCAG AA minimum)
- Focus states on all interactive elements
- Semantic HTML structure
- Alt text for all medical imagery
- Keyboard navigation support

## Responsive Breakpoints
- Mobile: Base (< 768px) - single column, stacked layout
- Tablet: md (768px+) - 2 columns where appropriate
- Desktop: lg (1024px+) - full multi-column layouts
- Large: xl (1280px+) - max container width