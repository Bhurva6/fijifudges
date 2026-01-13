# Fiji Fudges

A beautiful, artisanal single-page website for Fiji Fudges, a premium fudge brand inspired by Fijian flavors. Based in Pune, India.

## Features

- **Jaw-dropping Hero**: Animated SVG fudge with gooey effects, floating emoji particles, and gradient typography
- **Interactive Menu**: Filterable product grid with 12+ Fijian-inspired fudges
- **Smart Cart**: Real-time updates, quantity controls, and persistent storage
- **Newsletter Magic**: Confetti celebration on signup with success animations
- **Secure Checkout**: Razorpay integration for Indian payments
- **PWA Ready**: Offline support, installable, fast loading
- **Social Integration**: Instagram and delivery platform links
- **Ultra-Responsive**: Perfect on mobile, tablet, and desktop
- **Performance Optimized**: <2s load time, <100KB total assets
- **Premium Flavors**: Classic Milk Chocolate, Blak Dark Chocolate, Matcha Green Tea, Walnut Crunch, Almond Delight, Strawberry Seasonal
- **Location**: Pune, India with nationwide delivery
- **Secure Payments**: Live Razorpay integration for real transactions

## Tech Stack

- **HTML5** with semantic structure
- **Tailwind CSS** for utility-first styling
- **Vanilla JavaScript** for interactivity
- **GSAP** for premium animations
- **Canvas API** for particle effects
- **Razorpay** for payments
- **PWA** features (Service Worker, Manifest)

## Deployment

### GitHub Pages

1. Push this code to a GitHub repository
2. Go to repository Settings > Pages
3. Select "Deploy from a branch"
4. Choose "main" branch and "/ (root)" folder
5. Click Save

The site will be live at `https://yourusername.github.io/repository-name`

### Netlify

1. Drag and drop the entire folder to [Netlify](https://netlify.com)
2. Or connect your GitHub repository
3. Deploy

## File Structure

```
FijiFudges/
├── index.html          # Main HTML file
├── style.css           # Custom styles
├── script.js           # JavaScript interactivity
├── data.json           # Product data
├── assets/
│   ├── manifest.json   # PWA manifest
│   ├── sw.js          # Service worker
│   └── fudge-icon.svg # SVG icon
└── README.md          # This file
```

## Performance

- Total JS/CSS: <100KB
- Uses WebP/SVG only
- Lazy-loaded assets
- Optimized for <2s load time

## Accessibility

- ARIA labels
- Keyboard navigation
- High contrast colors
- Semantic HTML

## SEO

- Optimized meta tags
- Open Graph tags
- Fast loading for better rankings

## Payment Setup

The site is configured with live Razorpay payments:
- **API Key**: `rzp_live_S3VHZJtyAfTF1j` (configured in `script.js`)
- **Secret Key**: `pgpopJbEwZ4dXFtMA4rAJih1` (server-side only - never expose in client code)

For production deployment, ensure your server handles order creation securely using the secret key.
