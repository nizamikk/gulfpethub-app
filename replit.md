# Gulf Pet Hub

## Overview
Gulf Pet Hub is a regional pet services marketplace and directory platform designed for GCC countries (Oman, UAE, Saudi Arabia, Qatar, Kuwait, and Bahrain). It connects pet owners with various service providers (pet shops, vets, groomers, trainers, boarding, cattle care) and facilitates the buying and selling of pets and pet products. The platform prioritizes trust through clean design, mobile-first WhatsApp integration, and location-based discovery.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
The frontend uses React 18 with Wouter for routing, built with Vite. UI components are built with shadcn/ui (Radix UI primitives) and styled with Tailwind CSS, supporting light/dark modes and full RTL (Right-to-Left) layout for Arabic. TanStack Query manages server state, while React Hook Form with Zod handles form validation, sharing schemas with the backend. The design is card-based, mobile-optimized, and emphasizes WhatsApp integration. Internationalization is handled by react-i18next with support for English and Arabic languages.

### Backend
The backend is an Express.js server on Node.js with TypeScript, providing a RESTful JSON API. It uses Zod for request validation, sharing schemas with the client. PostgreSQL with Drizzle ORM is used for data storage, persisting user accounts, listings, and messages, with robust ownership and authorization checks.

### Data Storage
PostgreSQL with Drizzle ORM stores `users`, `businesses`, `pets`, and `contactMessages`. Listings (`businesses` and `pets`) include `userId` for ownership, enforcing authorization for modifications. A three-state status workflow (`pending`, `approved`, `deactivated`) is implemented for listings, with `submittedAt` and `approvedAt` timestamps.

### Key Architectural Decisions
- **Monorepo Structure**: Client and server in a single repository with shared TypeScript definitions for full-stack type safety.
- **Location-Based Filtering**: Hardcoded country and city cascading dropdowns for GCC-specific geographical filtering.
- **Category System**: Predefined service categories and pet types as string literals for flexibility.
- **Contact-First Design**: Prominent WhatsApp and phone number display on business cards to reflect regional preferences.
- **Status Workflow**: `pending`, `approved`, `deactivated` states for all listings, visible only when `approved`.
- **Authentication**: Replit Auth (OIDC) with multi-provider support, session management, and role-based access control for admin features.
- **Image Upload**: Native HTML file input for pet images with server-side upload. Client sends base64-encoded images to the backend, which uploads them to Replit Object Storage (Google Cloud Storage). Images are stored with ACL metadata marking them as public, and served via the `/objects/` proxy route which checks ACL permissions. This approach works around bucket-level Public Access Prevention while providing public image access.
- **Submission Confirmation**: Centralized modal dialog after successful listing submission, navigating to the user's dashboard.
- **Social Media Integration**: Business listings support various social media URLs (Facebook, Instagram, X, YouTube) and Google Maps links with star-based ratings, displayed as icon buttons.
- **Array Data Handling**: Defensive normalization for array fields like `category` and `services` to ensure robust rendering.
- **Chronological Ordering**: All listings (businesses and pets) are displayed in reverse chronological order by `submittedAt` timestamp, showing newest submissions first across public browse pages and admin panel.
- **Multi-Language Support**: Full English and Arabic translation support with automatic RTL layout switching. Language preference is persisted in localStorage and detected from browser settings. Translation files are organized by namespace (common, home, services, forms) with dedicated English (`client/src/i18n/en/`) and Arabic (`client/src/i18n/ar/`) directories. The Tailwind RTL plugin ensures proper layout mirroring for Arabic text direction.

### Core Features
- **Dashboard**: Users can view, manage, edit, and deactivate their business and pet listings.
- **Edit Listings**: Users can edit their pet listings through a dedicated edit page with currency display, city auto-reset, and image upload capabilities. When a listing is updated, its status is automatically reset to "pending", requiring admin re-approval before changes go live.
- **Admin Panel**: Admin users can view, approve, reject, and deactivate all listings, with access protected by role-based middleware.
- **Admin Re-Approval Workflow**: All listing edits require admin approval before changes are published, ensuring content quality and trust.
- **Phone Number Formatting**: `react-phone-number-input` provides international formatting, auto-detecting country codes based on location selection.
- **Currency Display**: Pet listings dynamically display the correct currency prefix based on the selected country.
- **Pet Detail Pages**: Individual pet listing pages with full information and contact buttons (WhatsApp, Phone, Email).
- **Dynamic Category Counts**: Home page displays real-time counts of approved businesses by category, fetched from the database.
- **Language Switcher**: Users can toggle between English and Arabic via a dropdown menu in the header. Language preference persists across sessions and automatically applies RTL layout for Arabic.

## External Dependencies
- **UI Framework**: Radix UI primitives with Tailwind CSS and tailwindcss-rtl plugin.
- **Database**: Neon serverless PostgreSQL via `@neondatabase/serverless` and Drizzle ORM.
- **Form Validation**: Zod for runtime validation, integrated with `drizzle-zod`.
- **Build Tools**: Vite for frontend, esbuild for backend, TypeScript for type checking.
- **Fonts**: Google Fonts (Inter/Poppins).
- **Icons**: Lucide React, React Icons (SiWhatsapp).
- **Session Management**: `connect-pg-simple` for PostgreSQL-backed sessions with `express-session`.
- **Image Storage**: Replit Object Storage (Google Cloud Storage).
- **Phone Input**: `react-phone-number-input`.
- **Internationalization**: react-i18next, i18next, i18next-browser-languagedetector for English/Arabic support.