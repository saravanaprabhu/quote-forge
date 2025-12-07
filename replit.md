# QuoteCraft - Indian SMB Quote Generator

## Overview

QuoteCraft is a professional quote generation application designed specifically for Indian small and medium-sized businesses (SMBs). The application enables users to create GST-compliant commercial quotes with branded templates, automatic tax calculations, and professional PDF export capabilities. Built with a focus on efficiency and productivity, it streamlines the quote creation process while ensuring compliance with Indian business requirements.

The application follows a B2B utility-first design approach, prioritizing data clarity, form usability, and professional document output. It implements the Fluent Design System principles to deliver a productivity-focused experience tailored to Indian business contexts.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool

**UI Component System**: 
- shadcn/ui component library (New York style variant) built on Radix UI primitives
- Tailwind CSS for styling with custom design tokens aligned to Fluent Design System
- Component aliases configured for clean imports (@/components, @/lib, @/hooks)

**State Management**:
- TanStack Query (React Query) for server state management and data fetching
- Local React state for form and UI state management
- No global state management library (Redux/Zustand) - component-level state only

**Routing**: 
- Wouter for lightweight client-side routing
- Four main routes: Dashboard (/), New Quote (/quote/new), Price Book (/price-book), Settings (/settings)

**Design System**:
- Inter font family via Google Fonts CDN
- Custom color system with CSS variables supporting light/dark themes
- Spacing based on Tailwind units (2, 4, 6, 8)
- Responsive grid layouts: two-column for quote creation, three-column for price book items
- A4-proportioned preview (max-w-4xl) for quote documents

**Form Handling**:
- React Hook Form with Zod schema validation via @hookform/resolvers
- Drizzle-Zod integration for type-safe form schemas derived from database schema

### Backend Architecture

**Server Framework**: Express.js with TypeScript

**API Design**:
- RESTful API endpoints under /api namespace
- CRUD operations for price book items (/api/price-book)
- JSON request/response format
- Express middleware for body parsing and request logging

**Development Setup**:
- Custom Vite integration for HMR during development (server/vite.ts)
- Separate build process for client (Vite) and server (esbuild)
- Server bundling with allowlisted dependencies to reduce cold start times
- Development logging with formatted timestamps

**Code Organization**:
- Routes defined in server/routes.ts
- Storage abstraction layer (server/storage.ts) implementing IStorage interface
- Database connection managed in server/db.ts
- Static file serving for production builds

### Data Storage

**ORM**: Drizzle ORM with PostgreSQL dialect

**Database Schema** (shared/schema.ts):
- `users` table: id (UUID), username (unique), password
- `priceBookItems` table: id (UUID), name, description, unitPrice (numeric with precision 12, scale 2)
- Schema shared between client and server for type consistency

**Migration Strategy**:
- Drizzle Kit for schema migrations (drizzle.config.ts)
- Migrations output to ./migrations directory
- Database URL required via environment variable (DATABASE_URL)

**Data Access Pattern**:
- DatabaseStorage class implements IStorage interface
- All database operations return typed entities
- Drizzle's query builder with eq() for WHERE clauses
- Returning() pattern for INSERT/UPDATE operations to get created/updated records

### Type Safety

**Shared Types** (client/src/lib/types.ts):
- LineItem, PriceBookItem, CompanyDetails, CustomerDetails, Quote
- API responses map string prices to numeric values in the frontend
- Zod schemas for runtime validation aligned with TypeScript types

**Type Flow**:
- Database schema (Drizzle) → Zod schemas → TypeScript types → React components
- InsertSchema types generated via drizzle-zod for form validation
- API layer transforms between database numeric strings and frontend numbers

### Business Logic

**Quote Generation**:
- Quote number auto-generation with date-based format: QT-YYYY-MMDD-XXX
- Automatic calculations: subtotal, discount, taxable value, GST (default 18%), grand total
- Indian currency formatting (INR) with proper locale support
- Date formatting for Indian locale (en-IN)

**Price Book Management**:
- Reusable product/service catalog
- Quick insertion into quote line items
- Search/filter functionality
- In-memory CRUD operations with server persistence

**GST Compliance**:
- GSTIN field support for both seller and customer
- Automatic GST calculation on taxable value (post-discount)
- Separate display of subtotal, discount, taxable amount, and GST

### Print/Export Functionality

**Quote Preview**:
- Print-optimized layout using CSS print media queries
- A4-proportioned preview with professional formatting
- Ref-based component for print triggering
- Company logo support with fallback to branded icon

## External Dependencies

### UI Component Libraries
- **Radix UI**: Headless UI primitives (accordion, dialog, dropdown, popover, select, tabs, toast, tooltip, etc.)
- **Lucide React**: Icon library for consistent iconography
- **cmdk**: Command palette component
- **embla-carousel-react**: Carousel component
- **class-variance-authority**: Type-safe variant styling
- **tailwind-merge** & **clsx**: Utility for merging Tailwind classes

### Form & Validation
- **React Hook Form**: Form state management and validation
- **Zod**: Schema validation library
- **@hookform/resolvers**: Bridge between React Hook Form and Zod
- **zod-validation-error**: Better error formatting

### Data Fetching & State
- **TanStack React Query**: Server state management, caching, and data synchronization

### Date Handling
- **date-fns**: Date manipulation and formatting (supporting Indian locale)

### Database & ORM
- **PostgreSQL**: Primary database (via pg driver)
- **Drizzle ORM**: Type-safe ORM with schema-first approach
- **Drizzle Kit**: Migration and schema management tool

### Development Tools
- **Vite**: Frontend build tool and dev server
- **esbuild**: Server-side bundling for production
- **tsx**: TypeScript execution for development
- **TypeScript**: Type system and compiler
- **Tailwind CSS**: Utility-first CSS framework with PostCSS

### Replit-Specific Integrations
- **@replit/vite-plugin-runtime-error-modal**: Error overlay for development
- **@replit/vite-plugin-cartographer**: Code navigation enhancement
- **@replit/vite-plugin-dev-banner**: Development mode indicator

### Not Yet Integrated (Noted in package.json)
- Authentication libraries (passport, passport-local, jsonwebtoken)
- Session management (express-session, connect-pg-simple, memorystore)
- File upload (multer)
- Email (nodemailer)
- AI capabilities (@google/generative-ai, openai)
- Payment processing (stripe)
- WebSockets (ws)
- Excel export (xlsx)
- Rate limiting (express-rate-limit)
- CORS handling (cors)
- Unique ID generation (nanoid, uuid)

These dependencies are present but not actively used in the current codebase, suggesting planned features for user authentication, quote sharing via email, AI-assisted quote generation, payment integration, and data export capabilities.