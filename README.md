# AI-Based Stock Market Analysis & Trading Application (Zerodha Kite Pro)

A professional, high-fidelity full-stack trading platform inspired by the **Zerodha Kite** design language. Optimized for high-density data analysis, AI-driven price forecasting, and seamless portfolio management.

---

## 🚀 Overview

This project provides a premium trading terminal experience, combining real-time market data visualization with advanced AI insights. The interface has been meticulously crafted to mirror industry-standard trading platforms, ensuring a clean, distraction-free environment for professional traders.

### Key Highlights:
- **Zerodha-Style UI/UX**: Clean light-themed aesthetic with precise alignment, professional typography, and a "Kite" color palette.
- **AI-Driven Predictions**: Machine learning models analyze historical data to provide bullish/bearish forecasts.
- **Dynamic Dashboard**: A 3-section workspace for monitoring margins, holdings, and market trends at a glance.
- **Professional Terminal**: A high-speed 3-panel layout optimized for active trading.

---

## ✨ Core Features

- **📊 Dashboard (Refined)**: 
  - **Equity & Commodity Cards**: Professional margin tracking with detailed used/available balances.
  - **Multi-color Portfolio Bar**: Visual sector-wise allocation with radio-style legend indicators.
  - **Holdings Summary**: High-impact P&L tracking with percentage-based performance indicators.
  - **Market Overview Chart**: Minimalist line chart with price callouts and internal legend markers.
- **💹 Trading Terminal**:
  - **Interactive Watchlist**: Sidebar featuring real-time NIFTY 50 and SENSEX indices at the top.
  - **Hover Trading Actions**: "Buy" (B) and "Sell" (S) buttons appearing on stock hover for instant order execution.
  - **Advanced Charting**: Integrated Price Charts with toggleable area fills.
- **💼 Portfolio Tracker**: Detailed breakdown of assets with real-time value calculation and sector allocation.
- **🧠 AI Prediction System**: Dedicated forecasting view with "AI Verdicts" and confidence scores.
- **👤 Personalized Profile**: 
  - Personalized greeting: "Hi, Manjunatha R".
  - Sleek dark-themed **Profile Modal** with detailed user stats and professional bio.
  - High-quality 3D finance branding in the navbar.

---

## 🎨 Design System

The application follows a strictly defined professional color palette:
- **Background**: `#fbfbfb` (Off-white for reduced eye strain)
- **Primary Brand**: `#ff5722` (Kite Orange)
- **Accent Blue**: `#387ed1` (Kite Blue)
- **Profit/Loss**: Professional green (`#4caf50`) and red (`#df5148`) indicators.

---

## 📐 Layout Architecture

### 1. Main Dashboard Layout
- **Full-Width Workspace**: Content expands to fill the available screen space next to the sidebar.
- **Fixed Sidebar (Watchlist)**: Permanent 400px panel for stock monitoring.
- **White-Background Header**: Clean greeting section that separates the navigation from the data.

### 2. Terminal Layout
- **Split-Panel Design**: Optimized for multitasking with Charting, Watchlist, and Order logs visible simultaneously.

---

## 📂 Project Structure

```
Stock-Morket/
├── frontend/                # React (Vite) Application
│   ├── public/              # Static assets (logo_white.png, etc.)
│   ├── src/
│   │   ├── components/      # Reusable UI elements
│   │   │   ├── layout/      # Sidebar, Navbar, MainLayout, ProfileModal
│   │   │   ├── charts/      # PriceChart (Customizable line/area charts)
│   │   │   └── ui/          # Standardized buttons and cards
│   │   ├── pages/           # Dashboard, Portfolio, Terminal, News
│   │   ├── assets/          # Project-specific images and styles
│   │   └── index.css        # Global design system & Tailwind layers
├── backend/                 # Java Spring Boot Application
└── README.md                # Project documentation
```

---

## 🛠 Technologies Used

- **Frontend**: React (Vite), Tailwind CSS, Chart.js, Lucide React, Axios.
- **Backend**: Java Spring Boot, Spring Security, MySQL.
- **Design Tools**: Custom 3D finance asset generation for a premium brand feel.

---

## 👤 Personalization

The system is pre-configured for **Manjunatha R**. To customize:
1. **Logo**: Update `public/logo_white.png` for a custom brand logo.
2. **Profile**: Update the user context in the frontend to reflect individual trader stats.

---

## 📝 Conclusion

This platform bridges the gap between complex financial analysis and a world-class user experience. By combining Zerodha’s minimalist design with advanced AI capabilities, it empowers traders to make data-backed decisions in a premium environment.

**Developed by: Manjunatha R**
*AI & Stock Market Enthusiast | Pro Trader*
