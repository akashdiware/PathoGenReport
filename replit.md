# Pathology Report System

## Overview

A professional pathology reporting tool designed for Indian medical laboratories. The application enables laboratory staff to create, manage, and generate comprehensive medical reports with customizable lab headers. It streamlines the workflow for pathology report generation with support for multiple test types including CBC, Lipid Profile, Liver Function Tests, Kidney Function Tests, Thyroid Function Tests, and Urine Analysis.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript using Vite as the build tool

**UI Component System**: Radix UI primitives with shadcn/ui components following the "New York" style variant. The design follows Material Design principles optimized for medical contexts, emphasizing clinical professionalism, efficiency, and data clarity.

**Styling Approach**: 
- TailwindCSS with custom design tokens for consistent spacing (4, 6, 8, 12, 16, 24px units)
- CSS variables for theme support (light/dark mode)
- Custom color palette centered around medical blue (199 89% 48%) for trustworthiness
- Print-optimized layouts for report generation

**State Management**: 
- TanStack Query (React Query) for server state and data fetching
- Local component state with React hooks
- Client-side localStorage for data persistence (via `clientStorage` utility)

**Routing**: Wouter for lightweight client-side routing with routes for Dashboard, New Report, Report History, and Lab Settings

**Data Visualization**: Recharts library for displaying test result charts with reference range comparisons

### Backend Architecture

**Server Framework**: Express.js with TypeScript running on Node.js

**API Structure**: RESTful API with routes prefixed with `/api`. Currently uses in-memory storage implementation with interface-based design for future database integration.

**Storage Layer**: 
- Interface-based storage abstraction (`IStorage`) allowing swappable implementations
- Current implementation: `MemStorage` (in-memory with Map-based storage)
- Designed for future PostgreSQL integration via Drizzle ORM

**Development Setup**:
- Vite middleware integration for HMR in development
- Separate build process for client (Vite) and server (esbuild)
- Custom logging middleware for API request tracking

### Data Models

**Lab Settings**: Stores laboratory configuration including name, address, contact information, registration number, and optional logo URL

**Reports**: Contains patient information (name, age, gender, sample ID, collection date, referring doctor), report type, test results stored as JSONB, and creation timestamp

**Test Results**: Structured as arrays of objects containing parameter name, result value, unit, and reference range

### Design System

**Typography**: Inter (primary font), Roboto Mono (for data/measurements)

**Component Patterns**:
- Card-based layouts with consistent padding and borders
- Form inputs with validation using React Hook Form + Zod
- Sidebar navigation with collapsible mobile support
- Modal dialogs for confirmations and previews
- Toast notifications for user feedback

**Responsive Design**: Mobile-first approach with breakpoint at 768px, sidebar converts to sheet/drawer on mobile

## External Dependencies

### Core Framework Dependencies
- **@tanstack/react-query**: Server state management and data synchronization
- **wouter**: Lightweight client-side routing
- **react-hook-form + @hookform/resolvers**: Form management with Zod schema validation
- **drizzle-orm + drizzle-zod**: ORM for future PostgreSQL integration with type-safe schema definitions
- **@neondatabase/serverless**: Prepared for serverless PostgreSQL deployment

### UI Component Libraries
- **@radix-ui/***: Comprehensive set of unstyled, accessible UI primitives (Dialog, Dropdown, Select, Toast, Sidebar, etc.)
- **lucide-react**: Icon library for consistent iconography
- **recharts**: Data visualization for test result charts
- **class-variance-authority + clsx + tailwind-merge**: Utility-first styling with variant management

### Development Tools
- **Vite**: Build tool and dev server with HMR
- **TypeScript**: Type safety across client and server
- **TailwindCSS + PostCSS**: Utility-first CSS framework
- **esbuild**: Fast server-side bundling for production

### Database & Storage
- **Drizzle Kit**: Database migration tool (configured for PostgreSQL)
- **@neondatabase/serverless**: PostgreSQL driver for serverless environments
- Currently using localStorage for client-side persistence with planned migration to PostgreSQL

### Additional Utilities
- **date-fns**: Date formatting and manipulation
- **nanoid**: Unique ID generation
- **connect-pg-simple**: Session store for future PostgreSQL sessions (currently unused)