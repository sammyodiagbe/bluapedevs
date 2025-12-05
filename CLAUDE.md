# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

BluapeDev is a professional consulting and service request platform for web development, mobile development, AI integration, automation solutions, and website improvements. Built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4.

**Key Features:**
- Multi-step service request wizard with form validation
- Calendly integration for consultation bookings
- Portfolio showcase with project filtering
- Interactive FAQ with search functionality
- Email notifications via Resend API
- Responsive design with light theme and dark CTAs

## Development Commands

```bash
# Start development server (runs on http://localhost:3000)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## Architecture

### Next.js App Router Structure
- Uses App Router (not Pages Router) with the `app/` directory
- `app/layout.tsx` - Root layout with Geist font configuration and metadata
- `app/page.tsx` - Home page component
- `app/globals.css` - Global styles with Tailwind CSS v4 imports

### Styling System
- **Tailwind CSS v4**: Uses the new `@import "tailwindcss"` syntax (not traditional `tailwind.config.js`)
- **CSS Variables**: Theme defined via `@theme inline` in `globals.css`
- **Dark Mode**: Automatic dark mode using `prefers-color-scheme` media query
- **Fonts**: Geist Sans and Geist Mono via `next/font/google`, exposed as CSS variables

### TypeScript Configuration
- Path alias: `@/*` maps to root directory for imports
- Strict mode enabled
- JSX mode: `react-jsx` (not `preserve`)

### ESLint Configuration
- Uses modern ESM config format (`eslint.config.mjs`)
- Extends `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`
- Ignores: `.next/`, `out/`, `build/`, `next-env.d.ts`

## Key Patterns

### Component Creation
- Default to Server Components (no "use client" directive needed)
- Add "use client" only when using hooks, browser APIs, or interactivity
- Use TypeScript for all components (.tsx)

### Styling Approach
- Custom CSS properties defined in `:root` for theming
- Tailwind utilities using v4 syntax
- No separate `tailwind.config.js` file - configuration via `@theme inline` in CSS

### Image Handling
- Use `next/image` component for optimized images
- Static assets in `public/` directory (served from root path `/`)

## Project Structure

```
app/
├── page.tsx                    # Home page with hero, services, portfolio preview
├── services/page.tsx           # Services showcase with comparison table
├── portfolio/page.tsx          # Project showcase gallery
├── faq/page.tsx               # FAQ with search and category filtering
├── request-service/page.tsx   # Multi-step service request wizard
├── book-consultation/page.tsx # Calendly booking integration
└── api/
    └── submit-request/route.ts # API endpoint for form submissions

components/
├── Header.tsx                 # Navigation with mobile menu
├── Footer.tsx                 # Footer with links and social
└── ui/                        # Reusable UI components
    ├── Button.tsx
    ├── Card.tsx
    ├── Input.tsx
    ├── Textarea.tsx
    ├── Badge.tsx
    └── Section.tsx

lib/
├── types/index.ts             # TypeScript interfaces
└── data/                      # Static data
    ├── services.ts            # Service definitions
    ├── portfolio.ts           # Portfolio items (placeholder)
    ├── testimonials.ts        # Client testimonials (placeholder)
    └── faqs.ts                # FAQ items
```

## Data Management

All content is managed through static data files in `lib/data/`:
- **Services** (`services.ts`): 5 service offerings with features, use cases, and technologies
- **Portfolio** (`portfolio.ts`): 6 placeholder projects with descriptions and tech stacks
- **Testimonials** (`testimonials.ts`): 6 client reviews with ratings
- **FAQs** (`faqs.ts`): 12 questions categorized by General, Pricing, Process, Technical, Support

To update content, edit the respective data files. The UI will automatically reflect changes.

## Environment Setup

Required environment variables (see `.env.local.example`):

```bash
# Resend API key for email notifications
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Email address to receive service requests
CONTACT_EMAIL=contact@bluapedev.com
```

### Setting up Resend
1. Sign up at https://resend.com
2. Verify your domain or use the test domain (onboarding@resend.dev)
3. Generate an API key
4. Add key to `.env.local`

### Setting up Calendly
1. Create a Calendly account at https://calendly.com
2. Update the `data-url` in `app/book-consultation/page.tsx` with your Calendly link
3. Customize event types as needed

## Form Submission Flow

1. User completes multi-step form in `/request-service`
2. Form validates required fields at each step
3. On submission, POST request sent to `/api/submit-request`
4. API route sends two emails via Resend:
   - Service request details to CONTACT_EMAIL
   - Confirmation email to client
5. Success page displayed to user

## UI Component Library

Reusable components in `components/ui/`:
- **Button**: Primary, secondary, outline variants with size options
- **Card**: Container with optional hover effects and padding sizes
- **Input/Textarea**: Form inputs with label, error, and helper text
- **Badge**: Small labels for tags and categories
- **Section**: Page section wrapper with background and padding options

All components use Tailwind CSS with zinc color palette and support light theme.
