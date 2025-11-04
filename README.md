# Corn Yield Prediction System - Frontend

A modern Next.js application for corn yield prediction with beautiful UI and placeholder data.

## Features

- 🌾 **Professional Home Page**: Multi-section landing page with hero, features, how-it-works, insights, CTA, and footer
- 📊 **Advanced Prediction Dashboard**: Comprehensive form with 7 input fields and multiple visualizations
- 🎨 **Modern UI Design**: Clean, professional design with gradients, shadows, and smooth transitions
- 📈 **Rich Data Visualizations**: 6 different chart types (Scatter, Bar, Line, Area, Radar, Multi-line)
- 🎯 **Placeholder Data**: All data is mocked for easy Figma conversion
- ✨ **Micro-interactions**: Hover effects, transitions, and animated elements
- 📱 **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- 🎨 **Consistent Design System**: Unified color scheme, typography, and spacing

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Charting library for data visualization
- **Lucide React** - Modern icon library

## Getting Started

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

## Project Structure

```
nextjs-frontend/
├── app/
│   ├── page.tsx           # Home page
│   ├── predict/
│   │   └── page.tsx       # Prediction page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/
│   └── Navbar.tsx         # Navigation component
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## Pages

### 1. Home Page (`/`)
**Enhanced Professional Landing Page with:**
- **Hero Section** - Modern gradient background with statistics badges (94% accuracy, 10K+ predictions, 500+ farms)
- **Features Grid** - 6 feature cards highlighting AI/ML, Real-time Data, Analytics, Weather Integration, Security, and Fast Processing
- **How It Works** - 4-step process visualization with icons and arrows
- **Data Insights** - 3 interactive charts:
  - Rainfall Impact Analysis (Scatter chart)
  - Temperature Correlation (Bar chart)
  - Historical Yield Trends 2018-2023 (Line chart)
- **Call-to-Action Section** - Prominent CTA with gradient background
- **Professional Footer** - Multi-column layout with links, resources, and social icons

### 2. Prediction Page (`/predict`)
**Comprehensive Prediction Dashboard with:**
- **Header Bar** - Quick access to History and Share functions
- **Advanced Input Form** - 7 data fields:
  - Region/State/County (dropdown with 5 options)
  - Average Temperature (°F)
  - Rainfall (inches)
  - Soil Moisture (% with slider)
  - Soil pH Level
  - Fertilizer Use (lbs/acre)
  - Wind Speed (mph)
- **Prediction Results Card** - Large gradient card showing:
  - Predicted yield with confidence level
  - Expected range (min-max)
  - Status indicators (Optimal Conditions, Weather Score, vs. Average)
  - Download and Share buttons
- **Visualizations**:
  - Historical Trends (Area chart)
  - 7-Day Weather Forecast (Multi-line chart)
  - Soil Health Analysis (Radar chart)
- **Recommendations Panel** - 4 actionable insights with icons
- **Pro Tips Section** - Quick tips for better predictions

## Converting to Figma

This application is designed with Figma conversion in mind:

1. All components use consistent spacing and sizing
2. Colors are defined in Tailwind config for easy extraction
3. Layout is grid-based for precise positioning
4. Components are modular and reusable

### Recommended Figma Plugins
- **html.to.design** - Import HTML/CSS directly
- **Figma to Code** - For reverse workflow
- **Anima** - Convert designs to code and vice versa

## Customization

### Colors
Edit `tailwind.config.ts` to change the color scheme:

```typescript
colors: {
  primary: {
    // Your custom colors
  },
}
```

### Charts
Modify chart data in respective page components:
- Home page: `app/page.tsx`
- Prediction page: `app/predict/page.tsx`

## Notes

- All data is placeholder/mock data
- No backend integration required
- Designed for static export to Figma
- Fully responsive design

## License

MIT
