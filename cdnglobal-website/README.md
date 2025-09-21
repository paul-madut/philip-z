# CDNGLOBAL Website Redesign

A modern, professional website for CDNGLOBAL - a Canadian commercial real estate advisory and brokerage company.

## ✨ Features

- **Modern Design**: Clean, premium, trustworthy visual design with deep teal accent color
- **Next.js 15**: Built with the latest Next.js App Router for optimal performance
- **Tailwind CSS**: Custom design system with glassmorphic effects and smooth animations
- **Responsive**: Mobile-first design that looks great on all devices
- **Accessible**: WCAG AA compliant with proper focus management and keyboard navigation
- **SEO Optimized**: Proper meta tags, structured data, and semantic HTML
- **Performance**: Optimized images, lazy loading, and efficient code splitting

## 🏗️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS with custom design tokens
- **UI Components**: Radix UI primitives with custom styling
- **Icons**: Phosphor Icons
- **Typography**: Inter font family
- **Animations**: GSAP (planned)
- **State Management**: Zustand (for complex interactions)

## 📱 Pages Implemented

### ✅ Completed
- **Homepage**: Full landing page with all required sections
  - Hero banner with statistics
  - Value propositions
  - Services overview
  - Case studies showcase
  - Team leadership section
  - Client testimonials
  - FAQ accordion
  - Contact CTA

### 🚧 In Progress
- **Header & Footer**: Fully responsive navigation with dropdown menus
- **Design System**: Comprehensive component library

### 📋 Planned
- About Us page (leadership, people, EDI)
- Services pages (individual service details)
- Properties listings
- Insights/Blog section
- Contact page with forms and office locations

## 🎨 Design System

### Colors
- **Primary**: Deep teal (#14b8a6) with full palette
- **Neutral**: Professional grays for text and backgrounds
- **Accent**: Teal variations for highlights and CTAs

### Typography
- **Font**: Inter (Google Fonts)
- **Scale**: Fluid typography with proper line heights
- **Hierarchy**: Clear heading structure

### Components
- **Cards**: Glassmorphic design with soft shadows
- **Buttons**: Multiple variants (primary, outline, ghost)
- **Forms**: Accessible inputs with proper validation styling
- **Navigation**: Sticky header with blur effect on scroll

## 📂 Project Structure

```
src/
├── app/                    # Next.js app router
│   ├── layout.tsx         # Root layout with header/footer
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles and CSS variables
├── components/
│   ├── home/              # Homepage sections
│   │   ├── HeroBanner.tsx
│   │   ├── ValuePropositions.tsx
│   │   ├── ServicesGrid.tsx
│   │   ├── CaseStudies.tsx
│   │   ├── TeamSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── FAQSection.tsx
│   │   └── ContactCTA.tsx
│   ├── layout/            # Layout components
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   └── ui/                # Reusable UI components
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── textarea.tsx
│       └── accordion.tsx
├── data/
│   └── sample-data.json   # Sample content data
└── lib/
    └── utils.ts           # Utility functions
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Development Server
The development server runs on [http://localhost:3000](http://localhost:3000) with hot reload enabled.

## 📊 Homepage Sections

### 1. Hero Banner
- Full-screen hero with Toronto skyline background
- Compelling headline and value proposition
- Call-to-action buttons
- Company statistics showcase
- Smooth scroll indicator

### 2. Value Propositions
- Four key differentiators with icons
- Local Expertise, Full-Service Offering, Client-First Approach, Global Reach
- Card-based layout with hover effects

### 3. Services Grid
- Five main service offerings
- Tenant/Landlord Representation, Investment Sales, Facilities Management, Legal Services
- Feature lists and "Learn More" CTAs

### 4. Case Studies
- Three featured success stories
- Metrics and testimonials
- Image galleries with overlay information
- Links to full case studies

### 5. Team Section
- Leadership team profiles
- Professional headshots and bios
- Contact information links

### 6. Testimonials
- Client testimonial carousel
- 5-star ratings and company logos
- Auto-play with manual controls

### 7. FAQ Section
- Accordion-style frequently asked questions
- Six common questions about services and processes

### 8. Contact CTA
- Multi-channel contact options
- Office locations and hours
- Final conversion-focused messaging

## 🎯 Key Features

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Flexible grid systems and typography scaling

### Accessibility
- Semantic HTML structure
- Proper ARIA labels and roles
- Keyboard navigation support
- High contrast ratios (WCAG AA)
- Screen reader compatibility

### Performance
- Next.js Image optimization
- Lazy loading for below-the-fold content
- Efficient bundle splitting
- Prefers-reduced-motion support

### SEO
- Semantic HTML structure
- Meta tags and Open Graph
- Structured data markup
- Sitemap generation (planned)

## 🔧 Customization

### Design Tokens
Colors, typography, and spacing are defined in `tailwind.config.js` and can be easily customized.

### Content Management
Sample data is stored in `src/data/sample-data.json` and can be replaced with a headless CMS or API integration.

### Component Theming
All components support dark mode and can be themed using CSS custom properties.

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is proprietary and confidential. All rights reserved by CDNGLOBAL.

---

**Built with ❤️ for CDNGLOBAL's digital presence**
