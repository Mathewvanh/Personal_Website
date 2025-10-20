# Mathew's Personal Website - Implementation Plan

## Project Overview
A Monet-inspired personal website with warm hardwood aesthetic - subdued but colorful, romantic yet technical.

## File Structure
```
/
├── index.html              # Main HTML structure
├── css/
│   ├── reset.css          # CSS reset/normalize
│   ├── variables.css      # Color palette, typography, spacing
│   ├── base.css           # Base styles, typography, layouts
│   ├── components.css     # Reusable components (cards, buttons)
│   ├── sections.css       # Section-specific styles
│   └── animations.css     # Animations and transitions
├── js/
│   ├── theme.js           # Dark mode toggle
│   ├── animations.js      # Scroll animations, fade-ins
│   ├── parallax.js        # Parallax effects
│   └── cursor.js          # Custom cursor effects
├── assets/
│   ├── images/            # Images and photos
│   └── textures/          # Watercolor textures
└── README.md              # Project documentation
```

## Implementation Phases (with Git Commits)

### Phase 1: Foundation
**Task 1.1: Project Setup**
- Create file structure
- Add basic HTML skeleton
- Set up CSS reset and base styles
- **Commit:** "chore: initialize project structure"

**Task 1.2: Design System**
- Implement CSS variables (colors, typography, spacing)
- Set up font imports (Crimson Text, Inter)
- Create base typography styles
- **Commit:** "feat: implement design system with Monet-inspired color palette"

### Phase 2: Landing Page
**Task 2.1: Landing Section HTML/CSS**
- Build centered landing with "Mathew" heading
- Add subtitle "Speedrunner, Researcher, Engineer"
- Implement very subtle Monet background
- **Commit:** "feat: add landing page with elegant typography"

**Task 2.2: Landing Animations**
- Add fade-in animation for landing content
- Implement smooth entrance effects
- **Commit:** "feat: add landing page fade-in animations"

### Phase 3: Navigation
**Task 3.1: Navigation Bar**
- Build minimal fixed top navigation
- Implement show/hide on scroll behavior
- Add smooth scroll to sections
- **Commit:** "feat: add responsive navigation with smooth scrolling"

### Phase 4: About Section
**Task 4.1: About Section Structure**
- Create "On Understanding Alien Intelligence" section
- Build 4 content blocks (The Work, The Philosophy, The Person, Design)
- Style with impressionistic backgrounds
- **Commit:** "feat: add About section with philosophy content"

**Task 4.2: About Section Animations**
- Add scroll-triggered fade-in animations
- Implement Intersection Observer
- **Commit:** "feat: add scroll animations to About section"

### Phase 5: Projects Section
**Task 5.1: Projects Cards HTML/CSS**
- Create 3 project cards (KANs, Fusion, Speedrun)
- Implement card layout with gentle shadows
- Style with watercolor-inspired backgrounds
- **Commit:** "feat: add Projects section with three project cards"

**Task 5.2: Projects Interactions**
- Add hover effects (gentle lift, color shifts)
- Implement lazy loading for project images
- **Commit:** "feat: add interactive hover effects to project cards"

### Phase 6: Fragments Section
**Task 6.1: Fragments Layout**
- Create journal-style fragment cards
- Add 3-4 sample reflections
- Style as postcard/journal entries
- **Commit:** "feat: add Fragments section with journal-style reflections"

**Task 6.2: Fragments Animations**
- Add staggered fade-in animations
- Implement scroll-triggered effects
- **Commit:** "feat: add animations to Fragments section"

### Phase 7: Connect Section
**Task 7.1: Contact Information**
- Build simple contact section
- Add social links (GitHub, email, etc.)
- Include warm invitation message
- **Commit:** "feat: add Connect section with contact information"

### Phase 8: Advanced Features
**Task 8.1: Dark Mode**
- Implement dark mode toggle
- Create night study aesthetic (deeper wood tones)
- Add smooth theme transition
- **Commit:** "feat: add dark mode with night study aesthetic"

**Task 8.2: Parallax Effects**
- Add subtle parallax scrolling to backgrounds
- Implement Monet-inspired floating elements
- **Commit:** "feat: add parallax scrolling effects"

**Task 8.3: Custom Cursor**
- Implement artistic custom cursor
- Add subtle interaction feedback
- **Commit:** "feat: add custom cursor effects"

### Phase 9: Responsive Design
**Task 9.1: Mobile Optimization**
- Implement mobile-first responsive breakpoints
- Optimize layouts for tablets and phones
- Test all interactions on small screens
- **Commit:** "feat: add responsive design for mobile devices"

### Phase 10: Performance & Polish
**Task 10.1: Performance Optimization**
- Optimize images and assets
- Implement lazy loading
- Minify CSS/JS (optional)
- **Commit:** "perf: optimize assets and implement lazy loading"

**Task 10.2: Final Polish**
- Add subtle watercolor textures
- Fine-tune transitions and timing
- Cross-browser testing
- **Commit:** "polish: final refinements and cross-browser fixes"

**Task 10.3: Documentation**
- Create comprehensive README.md
- Document setup and deployment
- **Commit:** "docs: add README with project documentation"

## Design Specifications

### Color Palette
```css
/* Light Mode */
--wood-light: #D4A574;
--wood-honey: #C19A6B;
--monet-blue: #8AB4C7;
--monet-green: #9CB09C;
--monet-lavender: #B4A7D6;
--background-cream: #FAF9F6;
--text-charcoal: #3A3A3A;

/* Dark Mode */
--wood-dark: #8B6F47;
--wood-deep: #6B5537;
--night-blue: #2A3F4F;
--night-green: #3A4F3F;
--background-night: #1A1814;
--text-warm-white: #F5F1E8;
```

### Typography
- **Headings:** Crimson Text (serif, elegant)
- **Body:** Inter (sans-serif, readable)
- **Accents:** Optional handwritten font for personal touches

### Key Principles
- Generous white/cream space
- Soft edges, gentle transitions (0.3s ease)
- Very subtle impressionistic effects
- Responsive and fast-loading
- Accessibility-first

## Current Status
**Phase:** Planning
**Next Step:** Proceed with Phase 1: Foundation

## Notes
- All commits should be descriptive and follow conventional commit format
- Test each feature thoroughly before committing
- Push to remote after each major phase completion
- Maintain the peaceful, intentional aesthetic throughout
