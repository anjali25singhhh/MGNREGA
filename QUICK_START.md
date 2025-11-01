# Quick Start Guide - Enhanced UI

## What's New?
✅ **Both auto-detect AND manual district selection** - clearly visible in a two-card layout
✅ **Modern, vibrant UI** - gradients, animations, and improved visual hierarchy
✅ **Better accessibility** - large fonts, emojis, high contrast for low-literacy users
✅ **Enhanced responsiveness** - works great on mobile and desktop

## Running the Application

### Option 1: Using Docker (Recommended)

```bash
# Start all services
docker compose up -d --build

# Wait for services to start, then open:
# Web: http://localhost:8080
# API: http://localhost:8081/health
```

### Option 2: Running Locally

#### Prerequisites
- Node.js 18+ installed
- PostgreSQL running
- Environment variables configured

#### Backend Setup
```bash
cd server
npm install
npm run dev
# Server runs on http://localhost:3001
```

#### Frontend Setup (in a new terminal)
```bash
cd web
npm install
npm run dev
# Web app runs on http://localhost:3000
```

## Testing the New Features

### 1. District Selection
- **Auto-Detect**: Click the green "Use My Location" button (requires location permission)
- **Manual Select**: Choose from the dropdown in the blue card
- **Visual Confirmation**: Selected district displays below with a green badge

### 2. Language Switching
- Click **English** or **हिन्दी** buttons in the header
- All text updates instantly, including tooltips and audio

### 3. Metric Tiles
- **Hover Effect**: Tiles scale up and show enhanced shadows
- **Audio (🔊)**: Click to hear the metric explained in selected language
- **Info (ℹ️)**: Hover or click to see detailed explanation

### 4. Charts
- Scroll down to see historical trends
- Each chart has color-coded sections
- Responsive and touch-friendly

## UI Features Checklist

✅ **Header**
- Gradient background with fist emoji
- Large, bold typography
- Language switcher with active state
- State name (Madhya Pradesh)

✅ **District Selector**
- Two-card layout (Auto-detect + Manual)
- Large icons and descriptive text
- Selected district feedback
- Bilingual instructions

✅ **Dashboard**
- Period header with gradient
- Grid of metric tiles
- 17 different metrics with icons
- Gradient number styling

✅ **Metric Tiles**
- Large emojis (50+ px)
- Gradient backgrounds
- Hover animations
- Audio and info buttons
- Tooltip with arrow

✅ **Charts**
- 4 trend charts
- Color-coded sections
- Emojis in headers
- Enhanced borders

✅ **Page Layout**
- Gradient background
- Welcome screen
- Loading animation
- Footer branding
- Smooth transitions

## Browser Compatibility
- ✅ Chrome/Edge (recommended)
- ✅ Firefox
- ✅ Safari
- ⚠️ Older browsers may not support all animations

## Mobile Testing
1. Open on mobile browser
2. Grant location permission for auto-detect
3. Test both portrait and landscape
4. Verify touch targets are large enough
5. Check text readability

## Troubleshooting

### No Districts Loading
- Check backend is running: `http://localhost:8081/health`
- Check browser console for errors
- Verify database has district data

### Location Not Working
- Ensure HTTPS or localhost (geolocation requires secure context)
- Check browser location permissions
- Try manual selection instead

### Styles Not Applying
- Clear browser cache (Ctrl+Shift+R)
- Check `globals.css` is loaded
- Verify Tailwind is building correctly

### Audio Not Working
- Check browser supports Web Speech API
- Ensure volume is not muted
- Try different browser (Chrome works best)

## Development Notes

### File Structure
```
web/
├── src/
│   ├── app/
│   │   ├── globals.css        # Custom animations
│   │   ├── layout.tsx
│   │   └── page.tsx           # Main page with layout
│   ├── components/
│   │   ├── Charts.tsx         # Enhanced chart sections
│   │   ├── Dashboard.tsx      # Metric grid
│   │   ├── DistrictSelector.tsx # Two-card selector
│   │   ├── Header.tsx         # Gradient header
│   │   └── MetricTile.tsx     # Individual metric card
│   └── lib/
│       ├── api.ts
│       ├── store.ts
│       └── translations.ts    # Extended translations
```

### Key Technologies
- **Next.js 15**: React framework with App Router
- **TailwindCSS 3.4**: Utility-first styling
- **Recharts 2.15**: Chart library
- **Zustand 5**: State management
- **TypeScript 5**: Type safety

### Customization
- Colors: Edit Tailwind classes in components
- Animations: Modify `globals.css`
- Text: Update `translations.ts`
- Layout: Adjust grid classes in components

## Performance

### Optimization Applied
- Responsive images (none currently, but prepared)
- CSS animations (hardware-accelerated)
- Lazy loading for charts
- Minimal JavaScript bundle
- Server-side rendering with Next.js

### Build for Production
```bash
cd web
npm run build
npm run start
```

## Deployment Checklist
- [ ] All environment variables set
- [ ] Database populated with data
- [ ] HTTPS configured (for geolocation)
- [ ] Reverse proxy setup (Nginx/Apache)
- [ ] Domain name configured
- [ ] SSL certificate installed
- [ ] Cron job for data refresh
- [ ] Error monitoring setup
- [ ] Analytics (optional)

## Support
For issues or questions:
1. Check browser console for errors
2. Verify all services are running
3. Review Docker logs: `docker compose logs`
4. Check database connectivity
5. Review `.env` configuration

## What to Tell Users

**For Low-Literacy Users:**
1. देखो, दो बड़े बक्से हैं (Look, there are two big boxes)
2. हरा बक्सा - अपने आप ढूंढे (Green box - finds automatically)
3. नीला बक्सा - खुद चुनें (Blue box - choose yourself)
4. बड़ी संख्याएं और चित्र देखें (See big numbers and pictures)
5. जानकारी सुनने के लिए स्पीकर दबाएं (Press speaker to hear)

**For Officials:**
- Accessible MGNREGA data visualization
- Both auto-location and manual district selection
- Real-time data with historical trends
- Bilingual support (English/Hindi)
- Mobile-responsive design
- Complies with accessibility standards

## Screenshots Locations
(To be added after deployment)
- Desktop view: Home page with selector
- Mobile view: Dashboard metrics
- Tablet view: Charts section
- Tooltip example
- Language switch demo

---

**Version**: 1.0.0 (Enhanced)
**Last Updated**: 2025-10-31
**Browser Requirements**: Modern browser with ES6+ support
