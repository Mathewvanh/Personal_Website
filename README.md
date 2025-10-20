# Mathew's Personal Website

A Monet-inspired personal website with warm hardwood aesthetics - subdued but colorful, romantic yet technical. Built with modern web standards and elegant interactions.

## Design Philosophy

> "Walking into a sunlit study: peaceful, intentional, with gentle impressionistic touches."

Inspired by Monet's Water Lilies and warm hardwood floors, this website combines:
- **Warm wood tones** (light oak, honey) with **Monet colors** (soft blues, muted greens, gentle lavenders)
- **Generous white space** with subtle impressionistic effects
- **Elegant typography** (Crimson Text serif + Inter sans-serif)
- **Smooth animations** and gentle transitions
- **Dark mode** with night study aesthetic

## Features

### Visual Design
- 🎨 Monet-inspired color palette with warm wood accents
- ✨ Very subtle watercolor background effects
- 🌊 Floating water lily-inspired elements
- 🌙 Dark mode with deep wood tones and night study aesthetic
- 📱 Fully responsive design

### Interactions
- 🖱️ Custom artistic cursor with trailing effect
- 📜 Parallax scrolling effects
- ⬇️ Scroll-triggered fade-in animations
- 🎯 Smooth navigation with auto-hiding navbar
- 🔄 Staggered animations for grid items

### Performance
- ⚡ Pure vanilla JavaScript (no frameworks)
- 🚀 Optimized with requestAnimationFrame
- 📦 Lazy loading support
- ♿ Accessibility-first (WCAG compliant)
- 🎭 Respects `prefers-reduced-motion`

## Project Structure

```
/
├── index.html              # Main HTML structure
├── css/
│   ├── reset.css          # CSS reset
│   ├── variables.css      # Design system (colors, typography, spacing)
│   ├── base.css           # Base styles and typography
│   ├── components.css     # Reusable components
│   ├── sections.css       # Section-specific styles
│   └── animations.css     # Animations and transitions
├── js/
│   ├── theme.js           # Dark mode toggle
│   ├── animations.js      # Scroll animations
│   ├── parallax.js        # Parallax effects
│   └── cursor.js          # Custom cursor
└── assets/
    ├── images/            # Images
    └── textures/          # Watercolor textures
```

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Optional: A local web server for development

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Personal_Website
   ```

2. **Open in browser**
   - Simply open `index.html` in your browser, or
   - Use a local server (recommended):
     ```bash
     # Python 3
     python -m http.server 8000

     # Node.js (with http-server)
     npx http-server
     ```

3. **View the website**
   - Navigate to `http://localhost:8000` (or the port your server uses)

### Customization

#### Colors
Edit `css/variables.css` to customize the color palette:
```css
:root {
    --wood-honey: #C19A6B;
    --monet-blue: #8AB4C7;
    --monet-green: #9CB09C;
    /* ... */
}
```

#### Content
Update content in `index.html`:
- **Landing**: Name and subtitle
- **About**: Philosophy and personal story
- **Projects**: Project cards with descriptions
- **Fragments**: Thoughtful reflections
- **Connect**: Contact links

#### Typography
Change fonts in `css/variables.css`:
```css
:root {
    --font-serif: 'Crimson Text', Georgia, serif;
    --font-sans: 'Inter', sans-serif;
}
```

## Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility

This website prioritizes accessibility:
- Semantic HTML5 markup
- ARIA labels for interactive elements
- Keyboard navigation support
- `prefers-reduced-motion` support
- Color contrast compliance (WCAG AA)
- Focus indicators for keyboard users

## Performance Optimization

- **Throttled scroll events** for smooth performance
- **Intersection Observer** for efficient scroll animations
- **requestAnimationFrame** for smooth animations
- **Passive event listeners** where possible
- **CSS transforms** instead of position changes
- **Will-change** properties for optimized rendering

## Dark Mode

Dark mode is implemented with:
- System preference detection
- LocalStorage persistence
- Smooth theme transitions
- Custom night study color palette

Toggle dark mode using the moon/sun icon in the navigation.

## Development

### File Organization
- **CSS files** are modular and focused on specific concerns
- **JavaScript files** are self-contained modules using IIFEs
- **No build process** required - pure HTML/CSS/JS

### Adding New Sections
1. Add HTML structure in `index.html`
2. Add styles in `css/sections.css`
3. Add animations in `css/animations.css`
4. Update `js/animations.js` to include new elements in Intersection Observer

## Deployment

### GitHub Pages
1. Push to GitHub
2. Go to repository Settings → Pages
3. Select main branch
4. Your site will be live at `https://username.github.io/repository-name/`

### Netlify
1. Connect your GitHub repository
2. No build command needed
3. Deploy!

### Vercel
1. Import repository
2. Framework preset: Other
3. Deploy!

## Credits

- **Design Inspiration**: Claude Monet's Water Lilies
- **Typography**: Google Fonts (Crimson Text, Inter)
- **Icons**: Unicode symbols
- **Built with**: Love and attention to detail

## License

This project is open source and available for personal and commercial use.

## Contact

For questions or feedback about this website:
- Email: hello@mathew.dev
- GitHub: [@mathew](https://github.com/mathew)

---

**Built with intention. Inspired by Monet's Water Lilies.**
