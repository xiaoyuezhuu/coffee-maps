# Technical Implementation Plan: CoffeeLore

**Version**: 1.0  
**Last Updated**: December 7, 2025  
**Status**: Draft

---

## Goal Description

This implementation plan outlines the technical approach to build **CoffeeLore**, an interactive coffee education web application. We will create a Next.js-based web app with a custom design system, interactive visualizations, and comprehensive coffee data. The app will feature an interactive coffee atlas, varietal database, processing methods explorer, flavor wheel, brew guides, and personalized recommendations.

Key deliverables include:
- Fully functional Next.js application with routing
- Custom design system with dark mode support
- Interactive map component for coffee origins
- Searchable coffee database (varietals, regions, processes)
- Interactive flavor wheel visualization
- Brew guide timers and calculators
- Responsive design (mobile and desktop)

---

## User Review Required

> [!IMPORTANT]
> **Technology Stack Decisions**
> 
> Based on the PRD discussions, I'm proposing the following technical choices:
> 
> 1. **Framework**: Next.js 14+ with App Router (modern React framework)
> 2. **Styling**: Vanilla CSS with CSS custom properties (no TailwindCSS unless requested)
> 3. **Data Storage**: JSON files for v1 (easy to migrate to CMS later)
> 4. **Map Library**: Leaflet (open-source, lightweight, no API keys needed)
> 5. **Visualization**: Custom SVG + D3.js for flavor wheel
> 6. **Animation**: CSS transitions + Framer Motion for complex interactions
> 7. **User Data**: LocalStorage for journal/preferences (no auth needed initially)
> 
> **MVP Scope**: Focusing on core educational features first:
> - Interactive Coffee Atlas with 10 regions
> - Beanopedia with 15-20 varietals
> - 6 processing methods with detailed explanations
> - Interactive flavor wheel
> - 5 brew method guides with timers
> - "Find Your Coffee" quiz/pairing system
> - Coffee journal (local storage)

> [!WARNING]
> **Framework Setup**
> 
> We'll use `npx create-next-app@latest` to scaffold the project. This will install the latest Next.js with TypeScript support (optional). I'll configure it with:
> - App Router (not Pages Router)
> - No TypeScript (using JavaScript for simplicity)
> - ESLint for code quality
> - Vanilla CSS (no Tailwind)

---

## Proposed Changes

### Phase 1: Foundation & Setup

#### [NEW] [package.json](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/package.json)
- Initialize Next.js project with required dependencies
- Add Leaflet for maps (`react-leaflet`, `leaflet`)
- Add Framer Motion for animations
- Add D3.js for flavor wheel visualization

#### [NEW] [next.config.js](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/next.config.js)
- Configure Next.js for optimal performance
- Set up image optimization
- Configure static export settings

#### [NEW] [.gitignore](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/.gitignore)
- Standard Next.js gitignore (node_modules, .next, etc.)

---

### Phase 2: Design System & Core Styles

#### [NEW] [app/globals.css](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/app/globals.css)
- CSS reset and base styles
- CSS custom properties for theming:
  - Color palette (coffee-inspired browns, creams, accent colors)
  - Typography scale (fluid typography)
  - Spacing system (consistent margins/paddings)
  - Breakpoints for responsive design
  - Dark mode variables
- Global animations and transitions
- Utility classes for common patterns

#### [NEW] [app/layout.js](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/app/layout.js)
- Root layout component
- Global navigation bar
- Dark mode toggle
- Meta tags for SEO
- Font imports (Google Fonts: Inter, Crimson Text)

---

### Phase 3: Data Layer

#### [NEW] [data/varietals.json](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/data/varietals.json)
- JSON data for coffee varietals
- Structure:
  ```json
  {
    "id": "gesha",
    "name": "Gesha/Geisha",
    "origin": "Ethiopia",
    "flavorProfile": ["floral", "jasmine", "bergamot", "tropical fruit"],
    "idealAltitude": "1500-2000m",
    "geneticLineage": "Typica family",
    "description": "...",
    "famousProducers": [...],
    "idealBrewMethods": ["v60", "kalita"]
  }
  ```

#### [NEW] [data/regions.json](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/data/regions.json)
- Coffee-growing regions with coordinates
- Structure includes: name, country, coordinates, altitude, climate, varietals, flavor characteristics

#### [NEW] [data/processes.json](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/data/processes.json)
- Processing methods data
- Includes: name, description, steps, flavor impact, examples

#### [NEW] [data/brew-methods.json](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/data/brew-methods.json)
- Brew method guides
- Structure: method name, equipment, grind size, water temp, ratio, steps with timing

#### [NEW] [data/flavor-wheel.json](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/data/flavor-wheel.json)
- Hierarchical flavor wheel data based on SCA standards
- Nested categories: fruity → berry → blueberry, etc.

---

### Phase 4: Core Components

#### [NEW] [components/Navigation/Navigation.js](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/components/Navigation/Navigation.js)
- Main navigation bar
- Links to all major sections
- Dark mode toggle
- Mobile hamburger menu
- Smooth scroll behavior

#### [NEW] [components/Navigation/Navigation.module.css](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/components/Navigation/Navigation.module.css)
- Navigation styles
- Sticky header behavior
- Mobile responsive menu

#### [NEW] [components/Card/Card.js](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/components/Card/Card.js)
- Reusable card component for varietals, regions, processes
- Hover effects
- Click to expand
- Image support

#### [NEW] [components/Card/Card.module.css](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/components/Card/Card.module.css)
- Card styling with glassmorphism effect
- Hover animations
- Responsive sizing

#### [NEW] [components/SearchBar/SearchBar.js](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/components/SearchBar/SearchBar.js)
- Search component for filtering content
- Real-time filtering
- Keyboard navigation support

---

### Phase 5: Feature Pages

#### [NEW] [app/page.js](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/app/page.js)
- Homepage/Dashboard
- Hero section with stunning coffee imagery
- Feature cards linking to main sections
- "Find Your Coffee" quiz entry point
- Recent/featured content

#### [NEW] [app/atlas/page.js](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/app/atlas/page.js)
- Interactive Coffee Atlas page
- Leaflet map integration
- Clickable markers for regions
- Side panel with region details
- Filter by characteristics

#### [NEW] [components/CoffeeMap/CoffeeMap.js](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/components/CoffeeMap/CoffeeMap.js)
- Leaflet map component
- Custom markers for coffee regions
- Popup information windows
- Zoom controls
- Responsive map sizing

#### [NEW] [app/beanopedia/page.js](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/app/beanopedia/page.js)
- Varietal database main page
- Grid of varietal cards
- Search and filter functionality
- Sort options (alphabetical, by origin, by flavor)

#### [NEW] [app/beanopedia/[varietalId]/page.js](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/app/beanopedia/[varietalId]/page.js)
- Individual varietal detail page
- Comprehensive information display
- Related varietals section
- Genetic lineage visualization
- Famous examples
- Recommended brew methods

#### [NEW] [app/processing/page.js](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/app/processing/page.js)
- Processing methods overview
- Visual comparison of methods
- Step-by-step process diagrams
- Flavor impact analysis
- Example coffees for each method

#### [NEW] [app/flavor-wheel/page.js](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/app/flavor-wheel/page.js)
- Interactive flavor wheel
- Zoomable D3.js visualization
- Click segments to explore
- Related coffees for each flavor note
- "My Palate" preference builder

#### [NEW] [components/FlavorWheel/FlavorWheel.js](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/components/FlavorWheel/FlavorWheel.js)
- D3.js-powered flavor wheel component
- Interactive SVG sunburst chart
- Hover and click interactions
- Smooth animations

#### [NEW] [app/brew-guide/page.js](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/app/brew-guide/page.js)
- Brew methods overview
- Cards for each brew method
- Quick reference guide

#### [NEW] [app/brew-guide/[methodId]/page.js](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/app/brew-guide/[methodId]/page.js)
- Detailed brew guide for specific method
- Step-by-step instructions
- Integrated timer component
- Grind size visual guide
- Ratio calculator
- Video/animation of technique

#### [NEW] [components/BrewTimer/BrewTimer.js](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/components/BrewTimer/BrewTimer.js)
- Interactive brew timer
- Multiple step timers
- Visual progress indicators
- Audio notifications
- Pause/reset functionality

#### [NEW] [app/find-coffee/page.js](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/app/find-coffee/page.js)
- Coffee pairing quiz
- Multi-step form with flavor preferences
- Recommendation algorithm
- Results with detailed explanations
- Save to journal functionality

#### [NEW] [app/journal/page.js](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/app/journal/page.js)
- Personal coffee journal
- Saved coffees and tasting notes
- LocalStorage persistence
- Export functionality (JSON/CSV)
- Statistics (favorite flavors, brew methods)

---

### Phase 6: Utilities & Helpers

#### [NEW] [lib/dataHelpers.js](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/lib/dataHelpers.js)
- Helper functions for data manipulation
- Search/filter utilities
- Recommendation algorithm
- Data validation

#### [NEW] [lib/localStorage.js](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/lib/localStorage.js)
- LocalStorage wrapper functions
- Save/load journal entries
- User preferences management
- Error handling

#### [NEW] [hooks/useDarkMode.js](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/hooks/useDarkMode.js)
- Custom React hook for dark mode
- Persists preference to localStorage
- Automatic system preference detection

---

### Phase 7: Content & Assets

#### [NEW] [public/images/](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/public/images/)
- Generate hero images using `generate_image` tool
- Coffee cherries, brewing, farm landscapes
- Region-specific imagery
- Icons for brew methods

#### [NEW] [public/icons/](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/public/icons/)
- SVG icons for navigation
- Brew method icons
- Process method icons

#### [NEW] [README.md](file:///Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps/README.md)
- Project documentation
- Setup instructions
- Development guide
- Deployment instructions

---

## Verification Plan

### Automated Tests

Currently, this is a greenfield project with no existing test infrastructure. For v1, we'll rely on manual verification and browser-based testing. Future iterations can add:
- Jest + React Testing Library for component tests
- Playwright for E2E tests

**For this implementation**, verification will be browser-based and manual.

### Manual Verification

#### 1. Development Server Startup
```bash
cd /Users/xiaoyue/repo/xiaoyuezhuu/coffee-maps
npm run dev
```
**Expected**: Server starts on `http://localhost:3000` without errors

#### 2. Homepage Verification
- Navigate to `http://localhost:3000`
- **Verify**: Hero section displays with stunning visuals
- **Verify**: Navigation bar is visible and responsive
- **Verify**: Feature cards link to all main sections
- **Verify**: Dark mode toggle works
- **Verify**: Mobile responsive design works (resize browser)

#### 3. Coffee Atlas Verification (Browser Testing)
Using the `browser_subagent` tool:
- Navigate to Atlas page
- **Verify**: Interactive map loads with region markers
- **Verify**: Clicking markers shows region information
- **Verify**: Side panel displays region details correctly
- **Verify**: Map is responsive and zoomable

#### 4. Beanopedia Verification
- Navigate to `/beanopedia`
- **Verify**: Grid of varietal cards displays
- **Verify**: Search bar filters results in real-time
- **Verify**: Clicking a varietal navigates to detail page
- **Verify**: Detail page shows comprehensive information
- **Verify**: Related varietals section displays correctly

#### 5. Flavor Wheel Verification
- Navigate to `/flavor-wheel`
- **Verify**: Interactive SVG flavor wheel renders
- **Verify**: Clicking segments expands/navigates hierarchy
- **Verify**: Hover states show flavor descriptions
- **Verify**: Related coffees display for selected flavors

#### 6. Brew Guide Verification
- Navigate to `/brew-guide`
- **Verify**: All brew methods display
- **Verify**: Click to enter V60 guide
- **Verify**: Timer component functions correctly
- **Verify**: Step-by-step instructions are clear
- **Verify**: Ratio calculator works

#### 7. Quiz/Pairing System Verification
- Navigate to `/find-coffee`
- **Verify**: Multi-step quiz displays
- **Verify**: Answers are recorded
- **Verify**: Recommendations are sensible
- **Verify**: Can save to journal

#### 8. Journal Verification
- Navigate to `/journal`
- **Verify**: Saved items from quiz appear
- **Verify**: Can add manual tasting notes
- **Verify**: Data persists after page reload (localStorage)
- **Verify**: Export functionality works

#### 9. Responsive Design Verification
- Test all pages at breakpoints:
  - Mobile: 375px, 428px
  - Tablet: 768px, 1024px
  - Desktop: 1440px, 1920px
- **Verify**: Navigation collapses to hamburger on mobile
- **Verify**: All content is readable and accessible
- **Verify**: Touch targets are appropriately sized

#### 10. Performance Verification
- Open DevTools → Lighthouse
- Run audit on homepage
- **Target Scores**:
  - Performance: > 90
  - Accessibility: > 95
  - Best Practices: > 90
  - SEO: > 90

#### 11. Dark Mode Verification
- Toggle dark mode on all pages
- **Verify**: Color scheme switches correctly
- **Verify**: Contrast ratios remain accessible
- **Verify**: Preference persists across navigation

---

## Implementation Phases

### Phase 1: Foundation (Estimated: 1-2 hours)
- Initialize Next.js project
- Set up git repository
- Create basic folder structure
- Install dependencies

### Phase 2: Design System (Estimated: 2-3 hours)
- Build globals.css with design tokens
- Create layout component
- Test dark mode implementation
- Build core reusable components (Card, Navigation, SearchBar)

### Phase 3: Data Layer (Estimated: 2-3 hours)
- Create all JSON data files
- Populate with initial content (15-20 varietals, 10 regions, etc.)
- Create data helper utilities

### Phase 4: Core Features (Estimated: 8-10 hours)
- Homepage
- Coffee Atlas with Leaflet
- Beanopedia with search
- Processing methods page
- Flavor wheel visualization
- Brew guides with timer
- Quiz/pairing system
- Coffee journal

### Phase 5: Polish & Optimization (Estimated: 2-3 hours)
- Add animations and micro-interactions
- Optimize images
- Test responsive design
- Run Lighthouse audits
- Fix accessibility issues
- Cross-browser testing

**Total Estimated Time**: 15-21 hours

---

## Technical Decisions & Rationale

### Why Next.js 14 with App Router?
- Modern React framework with excellent performance
- File-based routing makes navigation intuitive
- Built-in image optimization
- Server components for better initial load
- Easy to deploy (Vercel, Netlify)

### Why Vanilla CSS over TailwindCSS?
- More control over design system
- Easier to create custom animations
- No build-time dependencies
- Smaller bundle size
- Better for learning CSS fundamentals

### Why Leaflet over Mapbox?
- Open-source and free
- No API keys required
- Lightweight (~40KB gzipped)
- Excellent documentation
- React integration via `react-leaflet`

### Why LocalStorage for Journal?
- No backend required
- Instant reads/writes
- Perfect for personal data
- Can migrate to backend later
- Privacy-friendly (data stays on device)

### Why JSON files over Database/CMS?
- Simple to start with
- Version controlled
- No server costs
- Easy to edit and review
- Can migrate to Contentful/Sanity later

---

## Future Enhancements

Beyond MVP scope:
1. **PWA Support**: Offline access, installable
2. **Backend Integration**: User accounts, cloud sync
3. **Community Features**: Reviews, ratings, forums
4. **Advanced Search**: Fuzzy search, filters by multiple criteria
5. **Roasting Guides**: Extend education to roasting
6. **Cupping Protocols**: Professional tasting guides
7. **Video Content**: Brewing technique videos
8. **API**: Expose data for third-party apps

---

## Questions?

This plan provides a solid foundation for building CoffeeLore. Ready to proceed with implementation!
