# Simu Trade Mentor - Paper Trading Simulator

A comprehensive paper trading platform built with React, TypeScript, and Tailwind CSS. Practice trading with virtual money and learn investment strategies without financial risk.

## 🚀 Features

### 📊 Portfolio Management
- **Real-time Portfolio Tracking**: Monitor your total portfolio value, gains/losses, and performance metrics
- **Buying Power Management**: Track available funds for trading
- **Holdings Overview**: View all your stock positions with current values and performance
- **Add Funds**: Easily add virtual money to your account with preset amounts or custom values

### 🔍 Stock Trading
- **Stock Search**: Search and discover stocks across multiple sectors (Technology, Finance, Healthcare, etc.)
- **Market & Limit Orders**: Place both market orders and limit orders
- **Real-time Stock Data**: View current prices, changes, and percentage movements
- **Order Confirmation**: Secure trade confirmation dialogs before executing trades

### 📈 Market Analysis
- **Top Movers**: Track the biggest gainers and losers in the market
- **Sector Analysis**: Browse stocks by different sectors
- **Trending Stocks**: Identify popular and trending stocks
- **Price Charts**: Visual representation of stock price movements

### 🏆 Achievement System
- **Trading Achievements**: Unlock achievements based on trading performance
- **Progress Tracking**: Monitor your trading statistics and win rates
- **User Profile**: Comprehensive user statistics and achievement tracking

### 📱 User Experience
- **Mobile Responsive**: Optimized for both desktop and mobile devices
- **Modern UI**: Clean, intuitive interface built with shadcn/ui components
- **Dark/Light Theme**: Theme support for better user experience
- **Toast Notifications**: Real-time feedback for all trading actions

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and building
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: shadcn/ui component library
- **State Management**: React Context API with useReducer
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React
- **Form Handling**: React Hook Form with Zod validation
- **Routing**: React Router DOM
- **Local Storage**: Custom hooks for data persistence

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Layout/          # Layout components (MobileLayout, BottomNavigation)
│   └── ui/              # shadcn/ui components
├── contexts/            # React Context providers
│   ├── TradingContext.tsx    # Trading state management
│   └── UserContext.tsx       # User profile and achievements
├── data/                # Mock data and utilities
│   └── mockStocks.ts    # Stock data and search functions
├── hooks/               # Custom React hooks
│   ├── useLocalStorage.ts    # Local storage management
│   └── use-mobile.tsx       # Mobile detection
├── pages/               # Main application pages
│   ├── Dashboard.tsx    # Portfolio overview and management
│   ├── Trade.tsx        # Trading interface
│   ├── Markets.tsx      # Market analysis and stock browsing
│   ├── Portfolio.tsx    # Detailed portfolio view
│   ├── Profile.tsx      # User profile and settings
│   └── profile/         # Profile sub-pages
├── types/               # TypeScript type definitions
├── utils/               # Utility functions
│   └── achievements.ts  # Achievement system logic
└── lib/                 # Library configurations
    └── utils.ts         # Utility functions
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd simu-trade-mentor
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:5173](http://localhost:5173)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build in development mode
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎯 Key Features Implementation

### Trading System
- **Portfolio State Management**: Comprehensive state management using React Context and useReducer
- **Order Execution**: Buy/sell orders with validation and confirmation
- **Position Tracking**: Automatic calculation of average prices, gains, and returns
- **Trade History**: Complete history of all trading activities

### Data Management
- **Local Storage**: Persistent data storage for portfolio and user preferences
- **Mock Stock Data**: 70+ stocks across various sectors with realistic pricing
- **Search Functionality**: Advanced stock search by symbol, name, or sector

### User Interface
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Component Library**: Consistent UI using shadcn/ui components
- **Interactive Elements**: Smooth animations and transitions
- **Accessibility**: Proper ARIA labels and keyboard navigation

## 🔧 Customization

### Adding New Stocks
Edit `src/data/mockStocks.ts` to add new stocks:
```typescript
{
  symbol: "NEW",
  name: "New Company Inc.",
  price: 100.00,
  change: 2.50,
  changePercent: 2.56,
  sector: "Technology",
  description: "Company description"
}
```

### Modifying Achievements
Update `src/utils/achievements.ts` to add new achievement criteria and rewards.

### Styling
- Modify `tailwind.config.ts` for theme customization
- Update CSS variables in `src/index.css` for color schemes
- Customize component styles in individual component files

## 📊 Trading Features

### Portfolio Management
- **Total Portfolio Value**: Real-time calculation of all holdings
- **Buying Power**: Available funds for new trades
- **Gain/Loss Tracking**: Individual and total portfolio performance
- **Holdings Management**: View and manage all stock positions

### Order Types
- **Market Orders**: Execute immediately at current market price
- **Limit Orders**: Set specific price targets for execution
- **Order Validation**: Prevent insufficient funds or invalid quantities

### Market Data
- **Real-time Prices**: Simulated real-time stock price updates
- **Price Changes**: Track daily price movements and percentages
- **Sector Performance**: Analyze performance across different sectors

## 🎨 UI/UX Features

### Design System
- **Consistent Colors**: Profit/loss color coding throughout the app
- **Typography**: Clear hierarchy with proper font weights and sizes
- **Spacing**: Consistent spacing using Tailwind's spacing scale
- **Icons**: Meaningful icons from Lucide React library

### User Experience
- **Loading States**: Smooth loading indicators for better UX
- **Error Handling**: Comprehensive error messages and validation
- **Success Feedback**: Toast notifications for all user actions
- **Confirmation Dialogs**: Prevent accidental trades with confirmation modals

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel/Netlify
1. Connect your repository to Vercel or Netlify
2. Configure build settings:
   - Build command: `npm run build`
   - Output directory: `dist`
3. Deploy automatically on push to main branch

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Vite](https://vitejs.dev/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons by [Lucide](https://lucide.dev/)
- Charts by [Recharts](https://recharts.org/)

---

**Note**: This is a paper trading simulator for educational purposes only. No real money is involved, and this should not be used as financial advice.
