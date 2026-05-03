# AI-Based Stock Market Analysis & Trading Application

A professional, full-stack trading platform designed for high-density data analysis, AI-driven price forecasting, and seamless portfolio management. This application provides a trader-focused experience similar to industry leaders like Zerodha Kite and TradingView, enhanced with AI sentiment analysis and price prediction models.

---

## 🚀 Overview

This project is a comprehensive solution for modern traders, combining real-time market data visualization with advanced AI insights. It features a dual-layout architecture that separates the high-intensity trading terminal from the standard management dashboard, ensuring an optimal user experience for every task.

### Key Highlights:
- **AI-Driven Predictions**: Machine learning models analyze historical data and technical indicators to provide bullish/bearish forecasts.
- **Professional Terminal**: A 3-panel workspace optimized for fast decision-making and technical analysis.
- **Sentiment Analysis**: Real-time news aggregation with AI-powered impact assessment.
- **Portfolio Management**: Visual representation of asset allocation and real-time P&L tracking.

---

## ✨ Core Features

- **📊 Dashboard**: A comprehensive market pulse overview featuring indices (NIFTY 50, SENSEX), top movers, and AI-driven market sentiment.
- **💹 Trading Terminal**: A specialized 3-panel layout:
  - **Left**: Interactive Watchlist with live price updates and quick-action buy/sell buttons.
  - **Center**: Advanced Charting (Chart.js) and a tabbed tracker for Orders, Positions, and Holdings.
  - **Right**: High-speed Trading Panel for placing Regular, AMO, and Iceberg orders.
- **💼 Portfolio Tracker**: Detailed view of investments with:
  - Total Portfolio Value and P&L cards.
  - **Asset Allocation Pie Chart**: Visual breakdown of investments by sector (IT, Banking, Energy, etc.).
  - Holdings table with real-time value calculation.
- **📰 News & Sentiment**: Aggregated market news with AI-tagged impact (High/Low) and sentiment scores.
- **🧠 AI Prediction System**: Dedicated view for price forecasts with confidence intervals and technical "AI Verdicts."
- **👤 User Profile System**: 
  - Personalized header with avatar and name.
  - Interactive dropdown menu (Profile, Settings, Logout).
  - **Profile Modal**: A sleek, centered modal displaying the user's detailed profile, bio, and high-resolution photo.
- **🔐 Authentication**: Secure Login and Registration system.

---

## 📐 UI/UX Design & Layouts

The application utilizes two distinct layouts to provide the most efficient interface for different tasks:

### 1. Terminal Layout (`/terminal`)
Designed for active trading sessions:
- **Watchlist (Left)**: Fixed panel for quick stock selection.
- **Chart & Orders (Center)**: Fixed header/footer with scrollable internal data.
- **Trading UI (Right)**: Permanent access to order placement and market depth.

### 2. Main Layout (`/dashboard`, `/portfolio`, `/news`)
Designed for management and analysis:
- **Sidebar**: Fixed navigation for easy switching between functional areas.
- **Navbar**: Search bar, notifications, and the interactive user profile.
- **Content Area**: Fluid, scrollable workspace for data-heavy management pages.

---

## 📂 Project Structure

```
Stock-Morket/
├── frontend/                # React (Vite) Application
│   ├── src/
│   │   ├── components/      # Reusable UI elements
│   │   │   ├── layout/      # Sidebar, Navbar, MainLayout, TerminalLayout
│   │   │   ├── terminal/    # Watchlist, ChartPanel, TradingPanel
│   │   │   ├── charts/      # PriceChart, AssetPieChart
│   │   │   └── ui/          # Button, Card, Input
│   │   ├── pages/           # Dashboard, Portfolio, Terminal, News, Predictions
│   │   ├── store/           # Redux/Zustand State Management
│   │   ├── services/        # API communication (Axios)
│   │   └── assets/          # Static images and styles
├── backend/                 # Java Spring Boot Application
│   ├── src/main/java/       # Business logic and REST controllers
│   └── src/main/resources/  # MySQL and Application configuration
└── README.md                # Project documentation
```

---

## 🛠 Technologies Used

- **Frontend**:
  - **React (Vite)**: High-performance frontend library.
  - **Tailwind CSS**: Modern utility-first styling.
  - **Chart.js / React-Chartjs-2**: Dynamic data visualization.
  - **Lucide React**: Premium icon set.
  - **Axios**: HTTP client for API requests.
- **Backend**:
  - **Java Spring Boot**: Robust backend framework.
  - **Spring Security**: Authentication and authorization.
- **Database**:
  - **MySQL**: Relational database for user data and portfolios.

---

## ⚙️ Installation & Setup

### Prerequisites:
- Node.js (v16+)
- Java JDK 17+
- MySQL Server

### Frontend Setup:
1. Navigate to the `frontend/` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

### Backend Setup:
1. Open the `backend/` project in your IDE (IntelliJ IDEA or Eclipse).
2. Configure your MySQL credentials in `src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/stock_market_db
   spring.datasource.username=YOUR_USERNAME
   spring.datasource.password=YOUR_PASSWORD
   ```
3. Run the Spring Boot application.

---

## 👤 Personalizing Your Profile

The application features a personalized profile system for **Manjunatha R**. To add your real photo:

1. Locate your photo file (e.g., `linkdin.jpg`).
2. Save/Rename it to **`profile.jpg`**.
3. Place it in the **`src/assets/`** folder.
4. The application will automatically pick it up for:
   - The small header avatar.
   - The large profile modal popup.

---

## 🔄 Application Flow

1. **Access**: User enters the platform via the Login/Register screen.
2. **Analysis**: User navigates to the **Terminal** to perform technical analysis and view AI price predictions.
3. **Execution**: User places trades via the **Trading Panel**; orders are tracked in the bottom-center panel.
4. **Management**: User checks the **Dashboard** for market sentiment and reviews their **Portfolio** for asset allocation (Pie Chart) and performance.
5. **Personalization**: User clicks their profile in the header to view or manage their detailed information in the **Profile Modal**.

---

## 🔮 Future Enhancements

- **Broker Integration**: Connecting to real stock broker APIs for live trading.
- **WebSockets**: Implementing real-time "LTP" (Last Traded Price) streams.
- **Advanced AI**: Integration of Transformer-based models for better sentiment nuance.
- **Dark/Light Mode**: Toggle support for user-defined theme preferences.

---

## 📝 Conclusion

This **AI-Based Stock Market Analysis & Trading Application** bridge the gap between complex financial data and actionable trading insights. By leveraging modern web technologies and AI, it provides a powerful, professional tool for traders to navigate the markets with confidence.

**Developed by: Manjunatha R**
*AI & Stock Market Enthusiast | Pro Trader*
