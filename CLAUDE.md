# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install       # Install dependencies (first time)
npm run dev       # Start development server at http://localhost:3000
npm run build     # Production build
npm run lint      # ESLint check
```

## Architecture

**Next.js 15 App Router** — all routes live under `src/app/`. Each page is a Server Component by default; forms use `"use client"` Client Components.

```
src/
  app/
    layout.tsx          # Root layout — mounts Navbar and Footer around all pages
    globals.css         # Tailwind directives + custom CSS variables + component classes
    page.tsx            # Home page
    services/page.tsx   # Services detail page (alternating layout per service)
    free-quote/page.tsx # Quote page shell — imports QuoteForm
    contact/page.tsx    # Contact page shell — imports ContactForm
    not-found.tsx       # 404
  components/
    Navbar.tsx          # Fixed header; transparent on scroll-top, white/blurred when scrolled
    Footer.tsx          # Four-column footer with services, links, hours
    ServiceCard.tsx     # Reusable card used on Home and Services pages
    TestimonialCard.tsx # Star rating + quote card
    QuoteForm.tsx       # Full 8-field quote request form (client component)
    ContactForm.tsx     # 4-field contact form (client component)
    SectionWrapper.tsx  # Wraps sections and triggers scroll animations via IntersectionObserver
```

## Key Conventions

**Styling:** Tailwind utility classes. Custom component shortcuts (`.btn-primary`, `.btn-secondary`, `.input-field`, `.card`, `.section-heading`) are defined in `globals.css` under `@layer components`. Use those rather than repeating Tailwind chains.

**Fonts:** Loaded via Google Fonts CDN in `globals.css`. Apply headings with `style={{ fontFamily: "var(--font-montserrat)" }}` — Tailwind's `font-heading` class also works but the inline style is more reliable across SSR.

**Scroll animations:** Add `className="animate-on-scroll"` to any element inside a `<SectionWrapper>`. The wrapper's IntersectionObserver adds the `visible` class when the element enters the viewport. Stagger with inline `style={{ transitionDelay: "Xms" }}`.

**Business constants:** Phone number is defined locally in each page/component file as `PHONE` / `PHONE_HREF`. If the number changes, update all occurrences (Home page, Navbar, Footer, Services, Quote, Contact).

## Form Backend

Both forms (`QuoteForm.tsx`, `ContactForm.tsx`) are ready for Formspree. To wire up:

1. Create a form at [formspree.io](https://formspree.io)
2. Replace `FORMSPREE_ENDPOINT` constant at the top of each component with your endpoint
3. Uncomment the `fetch(FORMSPREE_ENDPOINT, ...)` block and remove the `setTimeout` simulation below it

## Image Placeholders

All `<Image>` / photo slots are placeholder `<div>` blocks with grey backgrounds. Replace by:
- Dropping real images into `public/images/`
- Using Next.js `<Image src="/images/filename.jpg" alt="..." fill />` inside a `relative` container
