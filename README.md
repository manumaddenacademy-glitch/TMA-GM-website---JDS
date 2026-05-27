# TMA Chess Match - Landing Page

Professional pre-selling landing page for The Madden Academy's Chess Match course series.

## Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **4-Course Structure**: Pre-Game (Parts 1 & 2), Midplay, and Post Play Chess Matches
- **Interactive Tabs**: Switch between courses with smooth animations
- **Digital Products Display**: 6 main products + bonus content in organized grid
- **Video Background**: Hero section with video background support
- **Professional Styling**: Dark theme with gold accents matching The Madden Academy brand
- **Mobile Navigation**: Hamburger menu for mobile devices
- **Smooth Scrolling**: Navigation with smooth scroll effects

## Project Structure

```
tma-gm-website---jds/
├── index.html           # Main landing page
├── styles.css           # All styling
├── script.js            # JavaScript functionality
├── package.json         # Project configuration
├── README.md            # This file
└── assets/              # Media files (to be added)
    ├── hero-bg.mp4      # Hero section video
    └── images/          # Additional images
```

## Getting Started

### Prerequisites
- No build tools required - runs on any web server
- Python 3 (optional, for local testing)

### Local Development

1. **Using Python's built-in server:**
```bash
npm start
# or
python3 -m http.server 8000
```

2. **Open in browser:**
```
http://localhost:8000
```

### Adding Video Background

1. Place your hero background video as `assets/hero-bg.mp4`
2. Video should be HD quality (1920x1080) for best results
3. Supported formats: MP4, WebM, Ogg

### Customization

#### Colors
Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #1a1a1a;       /* Dark background */
    --secondary-color: #d4af37;     /* Gold accent */
    --accent-color: #cc0000;        /* Red accent */
    --text-light: #ffffff;          /* Light text */
    --text-dark: #333333;           /* Dark text */
}
```

#### Pricing
Update the pricing section in `index.html`:
- Change `$79.99` to your actual price
- Modify pricing features list as needed

#### Course Content
The landing page comes with placeholder content for:

**Pre-Game Chess Match (Part 1):**
- Offensive Controls
- Defensive Controls
- 1 Play TD Design
- Blocking Guide
- Personnel Depth Chart
- Abilities

**Pre-Game Chess Match (Part 2 - Game Planning):**
- Game Plan Development
- Play Selection
- Scouting Guide

**Midplay Chess Match:**
- In-Game Adjustments
- Clock Management
- Momentum Control

**Post Play Chess Match:**
- Film Review
- Mistake Breakdown
- Next Match Prep

## Sections

### Navigation
- Fixed header with logo and navigation links
- Mobile responsive hamburger menu
- Smooth scroll navigation

### Hero Section
- Full-screen video background
- Gradient overlay for text readability
- Call-to-action button
- Animated entrance effects

### Courses Section
- 4 course tabs with smooth transitions
- Grid layout of digital products/chapters
- Card design with hover effects
- Feature lists for each product

### Pricing Section
- Single pricing tier display
- Included features list
- Enrollment call-to-action

### CTA Section
- Secondary call-to-action
- Motivational messaging

### Footer
- Quick links
- Contact information
- Copyright notice

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimization

- CSS Grid and Flexbox for responsive layouts
- Smooth CSS transitions and animations
- Optimized media queries
- Lazy loading for images (can be added)

## Deployment

The site can be deployed to:
- Netlify
- Vercel
- GitHub Pages
- Traditional web hosting

Simply push the files to your hosting provider.

## Contact

Email: manumaddenacademy@gmail.com

## License

© 2024 The Madden Academy. All rights reserved.
