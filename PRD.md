# Product Requirements Document: CoffeeLore

**Version**: 1.0  
**Last Updated**: December 7, 2025  
**Status**: Draft

---

## 1. Product Overview

**CoffeeLore** is an interactive web application designed to educate coffee enthusiasts about the intricate world of specialty coffee. The app combines rich educational content with interactive visualizations to make learning about coffee varietals, origins, processing methods, and brewing techniques both enjoyable and memorable.

### Vision
To create the most comprehensive, engaging, and visually stunning coffee education platform that transforms casual coffee drinkers into informed enthusiasts.

### Success Criteria
- Users spend >10 minutes per session exploring content
- Users discover new coffee knowledge in every session
- Users can confidently discuss coffee varietals, origins, and processes
- The app becomes a go-to reference for coffee professionals and enthusiasts

---

## 2. Target Audience

**Primary Users:**
- Coffee enthusiasts wanting to deepen their knowledge
- Home baristas exploring specialty coffee
- Coffee shop staff building product knowledge
- Curious drinkers transitioning from casual to specialty coffee

**User Needs:**
- Understand how origin, varietal, and processing affect flavor
- Learn optimal brewing methods for different beans
- Discover new coffees based on flavor preferences
- Access reliable, detailed information quickly

---

## 3. Core Features

### 3.1 Interactive Coffee Atlas 🗺️
**Purpose**: Visualize coffee origins and their unique characteristics

**Features:**
- Interactive world map highlighting coffee-growing regions
- Click regions to reveal detailed information:
  - Climate and altitude profiles
  - Notable producers and cooperatives
  - Dominant varietals grown
  - Regional flavor characteristics
  - Historical significance
- Filter by region, altitude, or flavor profile
- Beautiful visual presentation with rich imagery

### 3.2 Varietal Database ("Beanopedia") 📚
**Purpose**: Comprehensive encyclopedia of coffee varietals

**Features:**
- Detailed profiles for major varietals (Bourbon, Typica, Gesha, SL28, Caturra, etc.)
- For each varietal:
  - Origin story and genetic lineage
  - Ideal growing conditions
  - Flavor characteristics
  - Disease resistance
  - Famous examples/producers
  - Comparison to related varietals
- Search and filter functionality
- Visual family tree showing genetic relationships

### 3.3 Processing Methods Explorer 🔬
**Purpose**: Demystify how processing affects flavor

**Features:**
- Interactive explanations of processing methods:
  - Washed (wet processing)
  - Natural (dry processing)
  - Honey (pulped natural)
  - Anaerobic fermentation
  - Carbonic maceration
  - Experimental methods
- Side-by-side comparisons
- Visual step-by-step process diagrams
- Flavor impact breakdown
- Examples of notable coffees using each method

### 3.4 Dynamic Flavor Wheel 🎨
**Purpose**: Help users identify and explore flavor profiles

**Features:**
- Interactive, zoomable flavor wheel based on SCA standards
- Click flavor notes to:
  - See which coffees commonly exhibit this flavor
  - Learn what causes this flavor (terroir, processing, roasting)
  - Get tasting tips to identify it
- Personalized flavor profile builder ("My Palate")
- Recommendations based on flavor preferences

### 3.5 Brew Guide & Methods ☕
**Purpose**: Teach optimal brewing techniques

**Features:**
- Detailed guides for major brew methods:
  - Pour over (V60, Kalita, Chemex)
  - Immersion (French press, Clever dripper)
  - Espresso
  - Aeropress
  - Cold brew
- For each method:
  - Step-by-step instructions with timers
  - Grind size recommendations
  - Water temperature & ratios
  - Technique tips
  - Video demonstrations or animations
- Match brew method to coffee characteristics
- Built-in brew timer with notifications

### 3.6 Coffee Pairing System 🔗
**Purpose**: Connect all the dots - help users find their perfect cup

**Features:**
- "Find Your Coffee" quiz based on:
  - Flavor preferences
  - Desired brew method
  - Brewing expertise level
  - Adventurousness
- Smart recommendations linking:
  - "If you like [X varietal] from [Y region] with [Z processing], try..."
  - "This coffee pairs best with [brew method]"
- Save favorite coffees and notes
- Coffee journal for tracking tastings

### 3.7 Producer Spotlight 🌟
**Purpose**: Highlight notable producers and farms

**Features:**
- Curated profiles of exceptional producers
- Stories behind the farms
- Sustainability and social impact
- Innovation in processing or cultivation
- Where to buy their coffees

---

## 4. User Experience & Design Principles

### 4.1 Design Philosophy
- **Educational but not intimidating**: Information density balanced with clarity
- **Exploration-first**: Encourage discovery through interactive elements
- **Visually stunning**: Premium aesthetics that reflect specialty coffee culture
- **Mobile-friendly**: Responsive design for on-the-go learning

### 4.2 Visual Design
- **Color Palette**: Inspired by coffee (rich browns, creamy beiges, vibrant accent colors from coffee origins)
- **Typography**: Modern, readable fonts (consider: Inter, Outfit, or Crimson Text for headings)
- **Imagery**: High-quality photography of coffee cherries, landscapes, brewing
- **Animations**: Smooth micro-interactions, parallax effects, animated diagrams
- **Dark Mode**: Essential for premium feel and user preference

### 4.3 Navigation Structure
```
Home / Dashboard
├── Coffee Atlas (Map View)
├── Beanopedia (Varietals)
├── Processing Methods
├── Flavor Wheel
├── Brew Guides
├── My Coffee Journal
└── About / Glossary
```

### 4.4 Key Interactions
- Hover states reveal additional information
- Click-to-expand cards for deep dives
- Smooth transitions between views
- Breadcrumbs for complex navigation
- "Related Content" suggestions throughout

---

## 5. Technical Considerations

### 5.1 Technology Stack
- **Framework**: Next.js (React) for interactive components and routing
- **Styling**: Vanilla CSS with CSS variables for theming
- **Data**: JSON files for coffee data (can migrate to database later)
- **Maps**: Mapbox or Leaflet for interactive atlas
- **Animations**: CSS animations + Framer Motion for complex interactions
- **Charts**: D3.js or Recharts for flavor wheel and data visualizations

### 5.2 Performance Goals
- Initial load < 3 seconds
- Smooth 60fps animations
- Image optimization (WebP format, lazy loading)
- Code splitting for feature modules

### 5.3 Accessibility
- WCAG 2.1 AA compliance
- Keyboard navigation support
- Screen reader friendly
- Sufficient color contrast
- Alt text for all images

---

## 6. Content Strategy

### 6.1 Initial Content Scope
**Phase 1 (MVP):**
- 15-20 major coffee varietals
- 10 primary growing regions
- 6 core processing methods
- 5 brew methods with detailed guides
- Interactive flavor wheel (full SCA version)
- 5-10 producer spotlights

**Phase 2 (Expansion):**
- Expand to 50+ varietals
- 25+ regions (including micro-regions)
- All specialty processing methods
- Coffee chemistry deep-dives
- Roasting fundamentals
- Cupping protocols

### 6.2 Content Sources
- Specialty Coffee Association (SCA) resources
- World Coffee Research publications
- Coffee producer interviews and stories
- Scientific papers on coffee agronomy
- Expert barista knowledge

### 6.3 Content Updates
- Monthly producer spotlights
- Seasonal coffee highlights
- New processing method discoveries
- User-submitted tasting notes (future)

---

## 7. Key User Journeys

### Journey 1: The Curious Beginner
1. Lands on homepage → sees beautiful hero with coffee imagery
2. Clicks "Find Your Coffee" quiz
3. Answers flavor preference questions
4. Gets personalized recommendations
5. Clicks recommended varietal → reads Beanopedia entry
6. Explores related regions on map
7. Saves coffee to journal

### Journey 2: The Flavor Explorer
1. Visits Flavor Wheel
2. Hovers over "fruity" → sees subcategories
3. Clicks "berry" notes
4. Views coffees with berry characteristics
5. Compares processing methods that enhance berry notes
6. Learns which regions produce berry-forward coffees
7. Checks brew guide for optimal extraction

### Journey 3: The Brew Perfectionist
1. Just bought Ethiopian Natural Gesha
2. Searches "Gesha" in Beanopedia
3. Reads about delicate floral/jasmine notes
4. Clicks "Best Brew Methods" → directed to V60 guide
5. Follows step-by-step with integrated timer
6. Learns optimal temperature (92°C) and ratio (1:16)
7. Takes tasting notes in journal

---

## 8. Success Metrics

### Engagement Metrics
- Average session duration > 10 minutes
- Pages per session > 5
- Return visitor rate > 40%
- Time spent on interactive features (map, flavor wheel)

### Educational Metrics
- Quiz completion rate
- Content depth (% users who click into detailed views)
- Cross-referencing (navigating between related content)

### Quality Metrics
- User satisfaction score (surveys)
- Content accuracy (expert reviews)
- Mobile usability score

---

## 9. Out of Scope (v1)

- E-commerce / coffee purchasing
- Social features / community forums
- User-generated content (reviews, ratings)
- Coffee subscription recommendations
- Roasting guides and tutorials
- Detailed coffee chemistry (molecular level)
- Video content library
- Mobile native apps

---

## 10. Future Considerations

- **Gamification**: Badges for coffee knowledge milestones
- **Personalization**: AI-powered recommendations based on tasting history
- **Community**: User reviews, forums, coffee club finder
- **Commerce Integration**: Direct links to purchase featured coffees
- **Advanced Tools**: TDS calculator, brew ratio optimizer
- **Educational Paths**: Structured learning courses (beginner to expert)

---

## 11. Open Questions

> [!IMPORTANT]
> **Decisions Needed:**
> 
> 1. **Content Depth vs. Breadth**: Should we focus on fewer varietals with extremely detailed information, or broader coverage with moderate depth?
> 
> 2. **Interactivity Level**: How animated/interactive should the experience be? (Simple interactions vs. highly animated experience)
> 
> 3. **Mobile Priority**: Should this be mobile-first or desktop-optimized with mobile responsive?
> 
> 4. **Data Structure**: Should we build with a headless CMS for easier content updates, or stick with JSON files for v1?
> 
> 5. **User Accounts**: Do we need user authentication for the journal feature, or use local storage initially?

---

## 12. Next Steps

1. ✅ Complete PRD (this document)
2. User feedback on PRD scope and features
3. Create technical implementation plan
4. Design mockups for key pages (Homepage, Beanopedia entry, Coffee Atlas)
5. Set up development environment
6. Build design system and component library
7. Implement core features (prioritized by user journey importance)
8. Content creation and data structuring
9. Testing and refinement
10. Launch!

---

**Questions or Feedback?** This PRD is a living document and should evolve based on user needs and technical constraints.
