# HealthVault

## Overview

HealthVault is a modern, secure personal health record management platform that allows users to track their medical information, medications, allergies, appointments, and vaccinations. The application features a beautiful, eco-friendly design with an animated tree background and comprehensive health data management capabilities. Users can create, edit, and export their health records while maintaining complete control over their personal medical information.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Components**: Shadcn/ui component library with Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with custom CSS variables for theming, featuring a dark theme with teal accent colors
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API endpoints
- **Language**: TypeScript for full-stack type safety
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Session Management**: Express sessions with PostgreSQL store for persistent login state
- **File Structure**: Modular architecture with separate routes, storage layer, and database configuration

### Authentication System
- **Provider**: Replit OIDC (OpenID Connect) for secure authentication
- **Session Storage**: PostgreSQL-backed sessions with configurable TTL
- **Middleware**: Custom authentication middleware protecting API routes
- **Security**: HTTP-only secure cookies with CSRF protection

### Database Schema
- **Users Table**: Stores user profiles with health metadata (blood type, emergency contacts, DOB)
- **Health Records**: Comprehensive medical records with categorization (vitals, lab results, diagnoses, procedures)
- **Medications**: Active/inactive medication tracking with dosage and scheduling
- **Allergies**: Allergy management with severity levels and reaction descriptions
- **Appointments**: Healthcare appointment scheduling and tracking
- **Vaccinations**: Immunization record management
- **Medication Reminders**: Automated reminder system for medication adherence
- **Sessions**: Secure session storage for authentication persistence

### API Design
- **RESTful Endpoints**: Standard HTTP methods (GET, POST, PATCH, DELETE) for CRUD operations
- **Resource-Based URLs**: Clear endpoint structure (/api/health-records, /api/medications, etc.)
- **Error Handling**: Centralized error middleware with proper HTTP status codes
- **Request Validation**: Zod schema validation for all incoming data
- **Response Format**: Consistent JSON responses with proper error messages

### Development Environment
- **Hot Module Replacement**: Vite dev server with instant updates
- **TypeScript Compilation**: Shared types between frontend and backend via shared schema
- **Path Aliases**: Clean import paths using TypeScript path mapping
- **Development Tools**: Runtime error overlay and development banner for Replit environment

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle Kit**: Database migration and schema management tools

### Authentication Services
- **Replit OIDC**: OpenID Connect provider for user authentication
- **Passport.js**: Authentication middleware with OpenID strategy

### UI and Design Libraries
- **Radix UI**: Accessible component primitives for complex UI elements
- **Lucide React**: Modern icon library with consistent design
- **Tailwind CSS**: Utility-first CSS framework with custom color theming
- **Framer Motion**: Animation library for smooth UI transitions
- **Class Variance Authority**: Type-safe component variant management

### Development and Build Tools
- **Vite**: Fast build tool with hot module replacement
- **ESBuild**: Fast JavaScript bundler for production builds
- **TypeScript**: Static type checking for frontend and backend
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

### Form and Data Management
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: Schema validation for runtime type safety
- **TanStack Query**: Server state management with caching and synchronization
- **PDFKit**: PDF generation for health record exports

### Session and Security
- **Express Session**: Session management middleware
- **Connect-PG-Simple**: PostgreSQL session store
- **Nanoid**: Unique ID generation for secure identifiers

### Date and Utility Libraries
- **Date-fns**: Modern date manipulation and formatting
- **Memoizee**: Function memoization for performance optimization
- **clsx/twMerge**: Conditional CSS class name utilities