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

**Storage Layer**: Currently uses in-memory storage (`MemStorage` class implementing `IStorage` interface) with mock seed data. The interface is designed for easy migration to PostgreSQL with Drizzle ORM, which is already configured.

**Development Server**: Vite middleware integration for HMR during development. Custom logging middleware tracks API request duration and response data.

### Data Storage

**Current Implementation**: In-memory Map-based storage with UUIDs for entity IDs. This temporary solution seeds sample businesses and pets for development.

**Production-Ready Configuration**: Drizzle ORM configured for PostgreSQL via Neon serverless driver. Schema definitions in `shared/schema.ts` define four tables:
- `users`: Authentication (username/password)
- `businesses`: Service provider listings with categories, services array, location, contact info, ratings
- `pets`: Buy/sell listings with type, breed, pricing, listing type (sale/adoption)
- `contactMessages`: User inquiries

**Migration Path**: The codebase includes `drizzle.config.ts` and database schema with `gen_random_uuid()` for ID generation. A simple flag or environment variable can switch from `MemStorage` to `DrizzleStorage` implementing the same `IStorage` interface.

### Key Architectural Decisions

**Monorepo Structure**: Client and server code live in the same repository with shared TypeScript definitions. This enables type safety across the full stack and reduces duplication. Path aliases (`@/`, `@shared/`, `@assets/`) maintain clean imports.

**Location-Based Filtering**: Country and city are top-level filter dimensions. The location selector uses cascading dropdowns (country selection populates city options) to guide users through GCC-specific geography. This is hardcoded rather than dynamic to ensure data quality.

**Category System**: Six predefined service categories (Pet Shops, Veterinary, Grooming, Training, Boarding, Cattle Care) plus pet types (dog, cat, bird, rabbit, fish, other). Categories are string literals rather than enums for database flexibility.

**Contact-First Design**: Business cards prominently display WhatsApp and phone numbers with direct action buttons. This reflects regional preference for immediate messaging over form-based contact.

**Status Workflow**: Businesses have a `status` field (default: "pending") for future moderation/approval workflows. This architectural decision supports paid featured listings and quality control.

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

**Session Management**: `connect-pg-simple` package included for PostgreSQL-backed sessions (not yet implemented in memory storage).

**Image Assets**: Generated images stored in `attached_assets/generated_images/` for hero sections, business listings, and pet cards. These are imported directly in components via Vite's asset handling.