# Smart Supply Chain Optimization System - LogistiCore

A visually stunning, production-ready web application for monitoring and optimizing supply chain operations in real-time.

## 🚀 Features

- **Landing Page**: Animated hero section with supply chain flow visualization
- **Interactive Dashboard**: Real-time monitoring with sidebar navigation
- **Shipment Map**: Live map visualization with moving markers using Leaflet
- **Disruption Detection**: Alert system for weather, traffic, and route blockages
- **Analytics Dashboard**: Comprehensive charts and metrics using Recharts
- **AI Insights Panel**: Simulated intelligent recommendations
- **Route Optimization**: Dynamic route suggestions for disruptions

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router, JavaScript)
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS with glassmorphism effects
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Maps**: Leaflet with React-Leaflet
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

## 📦 Installation

1. Clone the repository
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎨 Design Features

- Dark theme with neon blue, green, and orange accents
- Glassmorphism UI components
- Smooth Framer Motion animations
- Fully responsive design
- Premium dashboard aesthetics

## 📊 Data Simulation

- Mock shipment data with real-time position updates
- Randomized disruption generation
- Simulated route optimization logic
- Analytics data visualization

## 🚀 Deployment

This application is optimized for deployment on Vercel:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set the root directory to `app/` in Vercel settings
4. Deploy!

## 📁 Project Structure

```
app/
├── app/                 # Next.js App Router pages
│   ├── page.js         # Landing page
│   ├── dashboard/      # Dashboard page
│   ├── layout.js       # Root layout
│   └── globals.css     # Global styles
├── components/         # Reusable UI components
├── store/             # Redux store and slices
├── data/              # Mock JSON data
├── utils/             # Utility functions
└── public/            # Static assets
```

## 🎯 Google Solution Challenge

This project was built for the Google Solution Challenge, demonstrating innovative solutions for supply chain optimization using modern web technologies.

## 📝 License

MIT License - feel free to use this project for learning and development purposes.
