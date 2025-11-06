# Gulf Pet Hub - Design Guidelines

## Design Approach
**Reference-Based**: Drawing from Airbnb's directory model and modern marketplace aesthetics, emphasizing trust, cleanliness, and visual browsing. The design prioritizes pet-friendly warmth while maintaining professional credibility for service providers.

## Core Design Principles
1. **Trust-First**: Clean, professional aesthetic that builds confidence in service providers
2. **Action-Oriented**: Prominent WhatsApp/contact buttons for immediate engagement (high mobile usage in GCC)
3. **Visual Browsing**: Card-based layouts with imagery for easy scanning
4. **Regional Context**: Arabic-friendly spacing, clear location indicators

## Typography
- **Primary Font**: Inter or Poppins (Google Fonts) - modern, clean, excellent readability
- **Hierarchy**:
  - Hero headline: text-5xl md:text-6xl font-bold
  - Section titles: text-3xl md:text-4xl font-semibold
  - Card titles: text-xl font-semibold
  - Body text: text-base leading-relaxed
  - Labels/meta: text-sm text-gray-600

## Layout System
**Spacing primitives**: Use Tailwind units 4, 6, 8, 12, 16, 20, 24 (e.g., p-6, gap-8, mb-12)
- Section padding: py-16 md:py-24
- Container max-width: max-w-7xl mx-auto px-4
- Card spacing: gap-6 md:gap-8
- Component internal padding: p-6 md:p-8

## Component Library

### Hero Section
- Full-width with soft gradient background
- Large hero image showing happy pets with owners in Gulf setting
- Centered search interface with country→city dynamic dropdowns
- Primary CTA: "Find Pet Services"
- Quick category pills below search (Pet Shops, Clinics, Grooming, etc.)

### Search & Filter
- Dual dropdown system (Country first, then Cities populate)
- Service category filter as icon cards (6 categories in 2 rows on mobile, 3 cols on desktop)
- Clear, rounded select inputs with borders
- Filter pills that can be cleared

### Business Listing Cards
- Horizontal layout on desktop (image left, details right)
- Vertical stack on mobile
- White background with subtle shadow (shadow-md hover:shadow-lg)
- Rounded corners (rounded-xl)
- Components per card:
  - Business logo/photo (square aspect ratio)
  - Star rating with count
  - Business name + service tags
  - Location badge (city, country)
  - Services list (pills/chips)
  - Contact row: WhatsApp button (prominent), Phone, Email icons
  - Google Maps link button

### Category Cards
- Icon + label grid layout
- 2 columns mobile, 3 columns tablet, 6 columns desktop
- Rounded backgrounds with soft hover states
- Pet-themed icons from Heroicons or Font Awesome

### Navigation
- Sticky header with logo left, nav links center, "Submit Listing" CTA right
- Mobile: Hamburger menu
- Links: Home, Services, Buy/Sell Pets, Products, About, Contact

### Buy/Sell Pet Listings
- Card grid: 1 col mobile, 2 cols tablet, 3-4 cols desktop
- Image-first cards with overlay titles
- Pet details: breed, age, price
- Seller contact button
- Favorite/save icon

### Footer
- 4-column layout (About, Services, Quick Links, Contact)
- Social media icons
- Newsletter signup
- Trust badges/certifications
- Copyright & legal links

## Images
- **Hero**: Large background image (1920x800px) of happy pet owners with pets in modern Gulf setting (clean park, modern home). Image should convey warmth, trust, and regional context
- **Category Icons**: Use Font Awesome pet-related icons (paw, dog, cat, heart)
- **Business Listings**: Placeholder for business photos/logos (400x300px aspect ratio)
- **Pet Listings**: Square format images (600x600px) for pets
- **About/How It Works**: Supporting images showing platform usage, happy customers

## Interactions
- Smooth hover states on cards (transform: translateY(-2px))
- Dropdown animations for location selectors
- Loading states for dynamic city population
- Clear focus states for accessibility
- WhatsApp buttons with brand green color (#25D366)

## Key UI Patterns
- **Contact Priority**: WhatsApp as primary action (culturally preferred in GCC)
- **Location Prominence**: Flag icons + city/country labels always visible
- **Social Proof**: Ratings stars, testimonial cards with photos
- **Empty States**: Friendly illustrations when no results
- **CTA Hierarchy**: Primary (WhatsApp/Contact) > Secondary (View Details) > Tertiary (Map/Email)