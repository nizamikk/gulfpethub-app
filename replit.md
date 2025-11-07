# Gulf Pet Hub

## Overview

Gulf Pet Hub is a regional pet services marketplace and directory platform serving the GCC countries (Oman, UAE, Saudi Arabia, Qatar, Kuwait, and Bahrain). The application connects pet owners with service providers (pet shops, veterinary clinics, groomers, trainers, boarding facilities, and cattle care services) and facilitates buying/selling of pets and pet products. The platform emphasizes trust-building through clean design, mobile-first WhatsApp integration for high engagement, and location-based discovery.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Routing**: React 18 with Wouter for client-side routing. The application uses a single-page application (SPA) architecture with Vite as the build tool and development server.

**UI Component System**: Implements shadcn/ui (Radix UI primitives) with Tailwind CSS for styling. The design system follows the "New York" variant with custom color tokens supporting light/dark modes. Components are aliased under `@/components` for clean imports.

**State Management**: TanStack Query (React Query) handles server state with configured defaults for infinite stale time and disabled refetching. No global client state library is used; component-level state with React hooks is sufficient for the current scope.

**Form Handling**: React Hook Form with Zod schema validation ensures type-safe form submissions. Forms leverage the shared schema definitions from the backend for consistent validation rules.

**Design Philosophy**: Airbnb-inspired card-based browsing with emphasis on visual discovery. The design prioritizes trust signals (ratings, contact information), mobile optimization, and WhatsApp-first engagement (critical for GCC market behavior). Spacing follows Tailwind's 4px grid system with defined primitives.

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript. The server handles both API routes and serves the SPA in production.

**API Design**: RESTful JSON API with endpoints organized by resource type (businesses, pets, contact messages). Routes are registered in `server/routes.ts` and use Express middleware for request parsing and logging.

**Data Validation**: Zod schemas defined in `shared/schema.ts` are shared between client and server. The backend validates incoming requests using `safeParse()` and returns formatted errors via `zod-validation-error`.

**Storage Layer**: Uses PostgreSQL database with Drizzle ORM (`DatabaseStorage` class implementing `IStorage` interface). All user accounts, sessions, listings, and messages are persisted in the database with proper ownership tracking and authorization checks.

**Development Server**: Vite middleware integration for HMR during development. Custom logging middleware tracks API request duration and response data.

### Data Storage

**Current Implementation**: PostgreSQL database with Drizzle ORM. Schema definitions in `shared/schema.ts` define four tables:
- `users`: User accounts with Replit Auth integration (id, email, name, profile image, updatedAt)
- `businesses`: Service provider listings with userId foreign key, status workflow, categories, services array, location, contact info, ratings, deactivatedReason field, submittedAt (auto-set on creation), approvedAt (auto-set when admin approves)
- `pets`: Buy/sell listings with userId foreign key, status workflow, type, breed, pricing, listing type (sale/adoption), deactivatedReason field, submittedAt (auto-set on creation), approvedAt (auto-set when admin approves)
- `contactMessages`: User inquiries with timestamp tracking

**Ownership Model**: Both businesses and pets tables include a `userId` foreign key linking to the users table. All CREATE operations automatically associate listings with the authenticated user. UPDATE operations enforce ownership checks using compound predicates (`and(eq(id), eq(userId))`), preventing cross-user modifications and returning 403 Forbidden for unauthorized attempts.

### Key Architectural Decisions

**Monorepo Structure**: Client and server code live in the same repository with shared TypeScript definitions. This enables type safety across the full stack and reduces duplication. Path aliases (`@/`, `@shared/`, `@assets/`) maintain clean imports.

**Location-Based Filtering**: Country and city are top-level filter dimensions. The location selector uses cascading dropdowns (country selection populates city options) to guide users through GCC-specific geography. This is hardcoded rather than dynamic to ensure data quality.

**Category System**: Six predefined service categories (Pet Shops, Veterinary, Grooming, Training, Boarding, Cattle Care) plus pet types (dog, cat, bird, rabbit, fish, other). Categories are string literals rather than enums for database flexibility.

**Contact-First Design**: Business cards prominently display WhatsApp and phone numbers with direct action buttons. This reflects regional preference for immediate messaging over form-based contact.

**Status Workflow**: Both businesses and pets follow a three-state lifecycle:
1. **pending** (default): Newly submitted listings awaiting admin approval. The `submittedAt` timestamp is automatically set when the listing is created.
2. **approved**: Admin-approved listings visible in public directory/marketplace. The `approvedAt` timestamp is automatically set when an admin changes the status to "approved".
3. **deactivated**: User-deactivated listings with tracked reason (sold via website, no response, or other)

Only approved listings appear in public browse/search pages. Users can deactivate their own listings through the dashboard, selecting a reason for analytics. The `deactivatedReason` field stores the user-selected reason for future reporting and insights.

**Timestamp Tracking**: The system tracks two key timestamps for every business and pet listing:
- `submittedAt`: Automatically set when a user submits a new listing (defaults to current timestamp on creation)
- `approvedAt`: Automatically set when an admin approves the listing (set to current timestamp when status changes to "approved")

**Authentication System**: Implements Replit Auth (OIDC) with multi-provider support:
- OAuth providers: Google, GitHub, X (Twitter), Apple
- Email/password authentication
- Session management with PostgreSQL-backed store (`connect-pg-simple`)
- Protected routes requiring authentication before access (SubmitListing, SubmitPet, Dashboard)
- Authorization checks preventing users from modifying others' listings (returns 403)

## External Dependencies

**UI Framework**: Radix UI provides accessible, unstyled primitives for 20+ components (dialogs, dropdowns, tooltips, etc.). Tailwind CSS handles all styling with a custom configuration extending the base theme.

**Database**: Neon serverless PostgreSQL configured via `@neondatabase/serverless` package. Connection string expected in `DATABASE_URL` environment variable. Drizzle ORM manages schema definitions and migrations.

**Form Validation**: Zod provides runtime type validation. `drizzle-zod` generates Zod schemas from Drizzle table definitions, ensuring database schema and validation logic stay in sync.

**Build Tools**: 
- Vite for frontend bundling and dev server with HMR
- esbuild for backend compilation (ES modules)
- TypeScript for type checking across the entire codebase

**Fonts**: Google Fonts (Inter/Poppins referenced in design guidelines) loaded via CDN in `index.html`.

**Icons**: Lucide React for general icons, React Icons (SiWhatsapp) for branded icons.

**Session Management**: PostgreSQL-backed sessions using `connect-pg-simple` with Replit Auth. Sessions persist across server restarts and support cookie-based authentication. The `express-session` middleware is configured with secure settings and database storage for production use.

**User Management**: Users can access their dashboard at `/dashboard` to:
- View all their business listings (any status: pending, approved, or deactivated)
- View all their pet listings (any status: pending, approved, or deactivated)  
- Deactivate active listings by selecting a reason (sold via website, no response, other)
- See status badges and timestamps for each listing
- Navigate directly to submit new listings

The dashboard uses tabbed navigation to switch between business and pet listings, with real-time status updates via TanStack Query cache invalidation after mutations.

**Admin Panel**: Users with `role = "admin"` in the database have access to the admin dashboard at `/admin` to:
- View all business and pet listings (regardless of status)
- See pending approval counts in stats cards
- Approve or reject pending business and pet submissions
- Deactivate approved listings
- View deactivation reasons for deactivated listings
- Use tabbed interface to switch between business and pet management

The admin panel is protected by middleware that verifies the user's admin role. Non-admin users attempting to access `/admin` receive a 403 error and are redirected to the home page. Admin status updates bypass ownership checks, allowing admins to manage any listing in the system.

**Image Assets**: Generated images stored in `attached_assets/generated_images/` for hero sections, business listings, and pet cards. These are imported directly in components via Vite's asset handling.

**Phone Number Formatting**: The `react-phone-number-input` library provides international phone number input with country flags and auto-formatting for both Business Listing and Pet Listing forms. The library automatically detects the country code based on the selected country in the location dropdown, pre-filling the WhatsApp and Phone fields with the appropriate dialing code (+968 for Oman, +971 for UAE, etc.). Users can select any country from the dropdown, and the country code is protected from deletion. Both forms display WhatsApp and Phone icons next to field labels for better visual clarity.

**Currency Display**: The Pet Listing form automatically displays the appropriate currency prefix in the Price field based on the selected country (OMR for Oman, AED for UAE, SAR for Saudi Arabia, QAR for Qatar, KWD for Kuwait, BHD for Bahrain). The currency appears as a non-editable prefix on the left side of the input field, updating dynamically when the user changes their country selection.

**Image Upload**: The Pet Listing form supports image uploads via Replit Object Storage using the Uppy file uploader. Users can upload pet photos directly from their camera or photo gallery (max 10MB). The upload component provides:
- A modal file picker with drag-and-drop support
- Real-time upload progress tracking
- Image preview with remove button
- Automatic image hosting on Google Cloud Storage
- Protected uploads requiring authentication
- Public visibility for uploaded pet images (accessible to all users)
- Owner-based access control for upload management

Technical implementation uses three server files (`server/objectStorage.ts`, `server/objectAcl.ts`, `client/src/components/ObjectUploader.tsx`) with API routes for presigned URL generation (`POST /api/objects/upload`), image serving (`GET /objects/:objectPath`), and ACL policy management (`PUT /api/pets/:id/image`).

**Social Media Integration**: Business listings support Facebook, Instagram, X (Twitter), YouTube, and Google Maps URL fields. All social media fields accept full HTTPS URLs with proper validation:
- Facebook, Instagram, Twitter, YouTube: Must be valid HTTPS URLs
- Google Maps URL (Required): Must start with `https://maps.google.com/` or `https://www.google.com/maps`
- Google Maps Rating (Optional): Numeric field (0-5) to display the business's Google Maps rating score
- All social media URLs are displayed as icon buttons on business cards with direct links

**Array Data Handling**: Components use defensive array normalization to handle both string and array formats for `category` and `services` fields. This prevents runtime errors when data formats are inconsistent:
```typescript
const normalizedCategory = Array.isArray(category) ? category : (category ? [category as any] : []);
```
This pattern is applied in BusinessCard, Dashboard, and AdminDashboard components to ensure resilient rendering regardless of database data format.

## Known Limitations

**Incognito Mode Authentication**: Replit Auth's CAPTCHA verification system may not work properly in incognito/private browsing mode due to browser privacy restrictions that block third-party cookies and local storage. Users experiencing "captcha token is invalid" errors in incognito mode should:
- Use a regular (non-incognito) browser window for signup/login, OR
- Use OAuth providers (Google, GitHub, X, Apple) instead of email/password authentication
- This is a client-side limitation of Replit Auth's CAPTCHA system and cannot be fixed from the application code

## Future Features (Postponed)

**Contact Verification System**: A planned feature to verify user contact information in Step 2 of the listing submission process:
- Email verification via OTP code
- WhatsApp verification via OTP code (if field is not empty)
- Phone number verification via SMS OTP code (if field is not empty)
- Implementation approach: Twilio Verify API (supports email, SMS, and WhatsApp OTP)
- Required credentials: TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_VERIFY_SERVICE_SID
- Note: User decided to implement this feature later