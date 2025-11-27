# TextLab - Text Analysis & Transformation Tool

## Overview

TextLab is a web-based text analysis and transformation utility that provides comprehensive text processing capabilities. The application allows users to analyze text for word frequencies, generate word clouds, detect common n-gram phrases, convert text case formats, and remove special characters. Built as a single-page application with a focus on data visualization and efficient text processing.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server
- **Wouter** for lightweight client-side routing
- **TanStack Query (React Query)** for server state management and data fetching
- **Tailwind CSS** for utility-first styling with custom design tokens

**UI Component System:**
- **shadcn/ui** component library built on Radix UI primitives
- Custom theme system supporting light/dark modes via CSS variables
- Material Design-inspired layout with influences from Linear and Notion
- Responsive grid-based layouts that stack vertically on mobile devices

**State Management:**
- Local component state using React hooks (`useState`, `useMemo`, `useCallback`)
- Client-side computation for text analysis (no backend calls for core analysis)
- React Query for any future server-side data requirements

**Design System:**
- Typography: Inter/Work Sans for UI, JetBrains Mono for code/data display
- Spacing system: Tailwind units (2, 4, 6, 8, 12, 16) for consistent rhythm
- Color system: HSL-based with CSS custom properties for theming
- Component variants using `class-variance-authority` for consistent styling

### Backend Architecture

**Server Framework:**
- **Express.js** on Node.js for HTTP server
- TypeScript for type safety across the stack
- ESM (ES Modules) architecture

**API Design:**
- RESTful endpoints under `/api` namespace
- Request validation using Zod schemas
- JSON request/response format
- Error handling with appropriate HTTP status codes

**Code Organization:**
- Route handlers in `server/routes.ts`
- Business logic separated in `server/text-analysis.ts`
- Static file serving for production builds
- Development mode uses Vite middleware for HMR

**Text Processing:**
- Server-side text analysis functions (case conversion, special character removal)
- Word frequency calculation with percentage metrics
- N-gram detection (bigrams, trigrams, 4-grams, 5-grams)
- Word cloud data generation
- All processing done synchronously in-memory

### Data Storage Solutions

**Current Implementation:**
- In-memory storage using Map data structures (`MemStorage` class)
- User management interface defined but not actively used
- No persistent database currently connected

**Database Configuration (Prepared but Unused):**
- **Drizzle ORM** configured for PostgreSQL
- Connection ready for Neon Database (serverless Postgres)
- Schema defined in `shared/schema.ts`
- Migration system configured via `drizzle-kit`
- Database URL expected via `DATABASE_URL` environment variable

**Rationale:** The application is designed as a stateless text utility tool that doesn't require data persistence. The database infrastructure is prepared for future features like user accounts, saved analyses, or text history.

### Build & Deployment Architecture

**Development:**
- Vite dev server with HMR for rapid frontend iteration
- Express server runs on same process for integrated development
- Hot module replacement via WebSocket connection
- TypeScript checking without emission

**Production Build:**
- Two-stage build process: Vite for client, esbuild for server
- Client assets compiled to `dist/public`
- Server bundled to single `dist/index.cjs` file
- Strategic bundling of server dependencies to reduce cold start times
- Static file serving from Express in production

**Build Optimization:**
- Server dependencies allowlisted for bundling vs. external
- Tree-shaking and minification via esbuild
- Asset optimization through Vite

## External Dependencies

### UI & Component Libraries
- **@radix-ui/react-*** - Headless UI primitives for accessible components (accordion, dialog, dropdown, tabs, toast, etc.)
- **shadcn/ui** - Pre-built component system following design guidelines
- **class-variance-authority** - Type-safe component variant management
- **tailwindcss** - Utility-first CSS framework
- **lucide-react** - Icon library for consistent iconography

### Data Management
- **@tanstack/react-query** - Server state management and data fetching
- **react-hook-form** - Form state management
- **@hookform/resolvers** - Validation resolver for react-hook-form
- **zod** - Runtime type validation and schema definition
- **drizzle-zod** - Zod schema generation from Drizzle schemas

### Database & ORM
- **drizzle-orm** - TypeScript ORM for SQL databases
- **@neondatabase/serverless** - Serverless PostgreSQL driver for Neon
- **drizzle-kit** - CLI tool for schema management and migrations

### Routing & Navigation
- **wouter** - Lightweight client-side routing (1KB alternative to React Router)

### Utilities
- **clsx** & **tailwind-merge** - Conditional className management
- **date-fns** - Date manipulation and formatting
- **nanoid** - Unique ID generation

### Development Tools
- **TypeScript** - Type checking and development experience
- **Vite** - Frontend build tool and dev server
- **esbuild** - Fast JavaScript bundler for server code
- **@replit/vite-plugin-*** - Replit-specific development enhancements

### Session Management (Configured but Unused)
- **express-session** - Session middleware for Express
- **connect-pg-simple** - PostgreSQL session store
- **memorystore** - In-memory session store fallback

**Note on PostgreSQL:** While the application is configured to use Drizzle ORM with PostgreSQL (specifically Neon Database), the current implementation uses in-memory storage. The database infrastructure can be activated by provisioning a database and setting the `DATABASE_URL` environment variable.