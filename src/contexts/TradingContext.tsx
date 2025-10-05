import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Portfolio, Trade, Holding, Stock } from '@/types';
import { getStockBySymbol } from '@/data/mockStocks';
import { useLocalStorage } from '@/hooks/useLocalStorage';

interface TradingState {
  portfolio: Portfolio;
  watchlist: string[];
  selectedStock: Stock | null;
}

type TradingAction =
  | { type: 'ADD_FUNDS'; amount: number }
  | { type: 'BUY_STOCK'; symbol: string; shares: number; price: number }
  | { type: 'SELL_STOCK'; symbol: string; shares: number; price: number }
  | { type: 'SET_SELECTED_STOCK'; stock: Stock | null }
  | { type: 'ADD_TO_WATCHLIST'; symbol: string }
  | { type: 'REMOVE_FROM_WATCHLIST'; symbol: string }
  | { type: 'UPDATE_STOCK_PRICES' }
  | { type: 'RESET_PORTFOLIO' };

const initialState: TradingState = {
  portfolio: {
    totalValue: 125430.50,
    totalGain: 12845.23,
    totalGainPercent: 11.41,
    buyingPower: 45230.00,
    holdings: [
      { symbol: "AAPL", shares: 50, avgPrice: 165.20, currentPrice: 178.50, currentValue: 8925, gain: 660, returnPercent: 7.98 },
      { symbol: "TSLA", shares: 25, avgPrice: 250.30, currentPrice: 242.84, currentValue: 6071, gain: -196, returnPercent: -3.13 },
      { symbol: "GOOGL", shares: 30, avgPrice: 138.50, currentPrice: 142.32, currentValue: 4270, gain: 115, returnPercent: 2.76 },
      { symbol: "MSFT", shares: 40, avgPrice: 368.40, currentPrice: 378.91, currentValue: 15156, gain: 420, returnPercent: 2.85 },
    ],
    trades: [
      { id: '1', symbol: "AAPL", type: "buy", shares: 10, price: 178.50, date: "2024-01-15", total: 1785 },
      { id: '2', symbol: "TSLA", type: "sell", shares: 5, price: 242.84, date: "2024-01-14", total: 1214.2 },
      { id: '3', symbol: "GOOGL", type: "buy", shares: 15, price: 142.32, date: "2024-01-12", total: 2134.8 },
      { id: '4', symbol: "MSFT", type: "buy", shares: 20, price: 378.91, date: "2024-01-10", total: 7578.2 },
    ],
  },
  watchlist: ['NVDA', 'META', 'AMZN'],
  selectedStock: null,
};

function tradingReducer(state: TradingState, action: TradingAction): TradingState {
  switch (action.type) {
    case 'ADD_FUNDS': {
      return {
        ...state,
        portfolio: {
          ...state.portfolio,
          buyingPower: state.portfolio.buyingPower + action.amount,
        },
      };
    }

    case 'BUY_STOCK': {
      const { symbol, shares, price } = action;
      const totalCost = shares * price;
      
      if (totalCost > state.portfolio.buyingPower) {
        return state; // Not enough buying power
      }

      const existingHolding = state.portfolio.holdings.find(h => h.symbol === symbol);
      let newHoldings: Holding[];

      if (existingHolding) {
        // Update existing holding
        const newShares = existingHolding.shares + shares;
        const newAvgPrice = ((existingHolding.avgPrice * existingHolding.shares) + totalCost) / newShares;
        const newCurrentValue = newShares * price;
        const newGain = newCurrentValue - (newAvgPrice * newShares);
        const newReturnPercent = (newGain / (newAvgPrice * newShares)) * 100;

        newHoldings = state.portfolio.holdings.map(h =>
          h.symbol === symbol
            ? {
                ...h,
                shares: newShares,
                avgPrice: newAvgPrice,
                currentPrice: price,
                currentValue: newCurrentValue,
                gain: newGain,
                returnPercent: newReturnPercent,
              }
            : h
        );
      } else {
        // Add new holding
        const newHolding: Holding = {
          symbol,
          shares,
          avgPrice: price,
          currentPrice: price,
          currentValue: totalCost,
          gain: 0,
          returnPercent: 0,
        };
        newHoldings = [...state.portfolio.holdings, newHolding];
      }

      const newTrade: Trade = {
        id: Date.now().toString(),
        symbol,
        type: 'buy',
        shares,
        price,
        date: new Date().toISOString().split('T')[0],
        total: totalCost,
      };

      const newTotalValue = newHoldings.reduce((sum, h) => sum + h.currentValue, 0);
      const newTotalGain = newHoldings.reduce((sum, h) => sum + h.gain, 0);
      const newTotalGainPercent = (newTotalGain / (newTotalValue - newTotalGain)) * 100;

      return {
        ...state,
        portfolio: {
          ...state.portfolio,
          buyingPower: state.portfolio.buyingPower - totalCost,
          holdings: newHoldings,
          trades: [newTrade, ...state.portfolio.trades],
          totalValue: newTotalValue,
          totalGain: newTotalGain,
          totalGainPercent: newTotalGainPercent,
        },
      };
    }

    case 'SELL_STOCK': {
      const { symbol, shares, price } = action;
      const existingHolding = state.portfolio.holdings.find(h => h.symbol === symbol);
      
      if (!existingHolding || existingHolding.shares < shares) {
        return state; // Not enough shares to sell
      }

      const totalValue = shares * price;
      const newShares = existingHolding.shares - shares;
      
      let newHoldings: Holding[];
      if (newShares === 0) {
        // Remove holding completely
        newHoldings = state.portfolio.holdings.filter(h => h.symbol !== symbol);
      } else {
        // Update holding
        const newCurrentValue = newShares * price;
        const newGain = newCurrentValue - (existingHolding.avgPrice * newShares);
        const newReturnPercent = (newGain / (existingHolding.avgPrice * newShares)) * 100;

        newHoldings = state.portfolio.holdings.map(h =>
          h.symbol === symbol
            ? {
                ...h,
                shares: newShares,
                currentPrice: price,
                currentValue: newCurrentValue,
                gain: newGain,
                returnPercent: newReturnPercent,
              }
            : h
        );
      }

      const newTrade: Trade = {
        id: Date.now().toString(),
        symbol,
        type: 'sell',
        shares,
        price,
        date: new Date().toISOString().split('T')[0],
        total: totalValue,
      };

      const newTotalValue = newHoldings.reduce((sum, h) => sum + h.currentValue, 0);
      const newTotalGain = newHoldings.reduce((sum, h) => sum + h.gain, 0);
      const newTotalGainPercent = (newTotalGain / (newTotalValue - newTotalGain)) * 100;

      return {
        ...state,
        portfolio: {
          ...state.portfolio,
          buyingPower: state.portfolio.buyingPower + totalValue,
          holdings: newHoldings,
          trades: [newTrade, ...state.portfolio.trades],
          totalValue: newTotalValue,
          totalGain: newTotalGain,
          totalGainPercent: newTotalGainPercent,
        },
      };
    }

    case 'SET_SELECTED_STOCK':
      return {
        ...state,
        selectedStock: action.stock,
      };

    case 'ADD_TO_WATCHLIST':
      return {
        ...state,
        watchlist: state.watchlist.includes(action.symbol) 
          ? state.watchlist 
          : [...state.watchlist, action.symbol],
      };

    case 'REMOVE_FROM_WATCHLIST':
      return {
        ...state,
        watchlist: state.watchlist.filter(symbol => symbol !== action.symbol),
      };

    case 'UPDATE_STOCK_PRICES': {
      // Simulate price updates (in real app, this would come from API)
      const updatedHoldings = state.portfolio.holdings.map(holding => {
        const stock = getStockBySymbol(holding.symbol);
        if (stock) {
          const newCurrentValue = holding.shares * stock.price;
          const newGain = newCurrentValue - (holding.avgPrice * holding.shares);
          const newReturnPercent = (newGain / (holding.avgPrice * holding.shares)) * 100;
          
          return {
            ...holding,
            currentPrice: stock.price,
            currentValue: newCurrentValue,
            gain: newGain,
            returnPercent: newReturnPercent,
          };
        }
        return holding;
      });

      const newTotalValue = updatedHoldings.reduce((sum, h) => sum + h.currentValue, 0);
      const newTotalGain = updatedHoldings.reduce((sum, h) => sum + h.gain, 0);
      const newTotalGainPercent = (newTotalGain / (newTotalValue - newTotalGain)) * 100;

      return {
        ...state,
        portfolio: {
          ...state.portfolio,
          holdings: updatedHoldings,
          totalValue: newTotalValue,
          totalGain: newTotalGain,
          totalGainPercent: newTotalGainPercent,
        },
      };
    }

    case 'RESET_PORTFOLIO':
      return initialState;

    default:
      return state;
  }
}

interface TradingContextType {
  state: TradingState;
  dispatch: React.Dispatch<TradingAction>;
  addFunds: (amount: number) => void;
  buyStock: (symbol: string, shares: number, price: number) => boolean;
  sellStock: (symbol: string, shares: number, price: number) => boolean;
  setSelectedStock: (stock: Stock | null) => void;
  addToWatchlist: (symbol: string) => void;
  removeFromWatchlist: (symbol: string) => void;
  updateStockPrices: () => void;
  resetPortfolio: () => void;
}

const TradingContext = createContext<TradingContextType | undefined>(undefined);

export function TradingProvider({ children }: { children: ReactNode }) {
  const [storedState, setStoredState] = useLocalStorage('trading-state', initialState);
  const [state, dispatch] = useReducer(tradingReducer, storedState);

  // Sync state with localStorage
  React.useEffect(() => {
    setStoredState(state);
  }, [state, setStoredState]);

  const addFunds = (amount: number) => {
    dispatch({ type: 'ADD_FUNDS', amount });
  };

  const buyStock = (symbol: string, shares: number, price: number): boolean => {
    const totalCost = shares * price;
    if (totalCost > state.portfolio.buyingPower) {
      return false;
    }
    dispatch({ type: 'BUY_STOCK', symbol, shares, price });
    return true;
  };

  const sellStock = (symbol: string, shares: number, price: number): boolean => {
    const holding = state.portfolio.holdings.find(h => h.symbol === symbol);
    if (!holding || holding.shares < shares) {
      return false;
    }
    dispatch({ type: 'SELL_STOCK', symbol, shares, price });
    return true;
  };

  const setSelectedStock = (stock: Stock | null) => {
    dispatch({ type: 'SET_SELECTED_STOCK', stock });
  };

  const addToWatchlist = (symbol: string) => {
    dispatch({ type: 'ADD_TO_WATCHLIST', symbol });
  };

  const removeFromWatchlist = (symbol: string) => {
    dispatch({ type: 'REMOVE_FROM_WATCHLIST', symbol });
  };

  const updateStockPrices = () => {
    dispatch({ type: 'UPDATE_STOCK_PRICES' });
  };

  const resetPortfolio = () => {
    dispatch({ type: 'RESET_PORTFOLIO' });
  };

  const value: TradingContextType = {
    state,
    dispatch,
    addFunds,
    buyStock,
    sellStock,
    setSelectedStock,
    addToWatchlist,
    removeFromWatchlist,
    updateStockPrices,
    resetPortfolio,
  };

  return (
    <TradingContext.Provider value={value}>
      {children}
    </TradingContext.Provider>
  );
}

export function useTrading() {
  const context = useContext(TradingContext);
  if (context === undefined) {
    throw new Error('useTrading must be used within a TradingProvider');
  }
  return context;
}
