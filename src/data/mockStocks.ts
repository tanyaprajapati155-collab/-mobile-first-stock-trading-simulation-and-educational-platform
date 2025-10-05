import { Stock } from '@/types';

export const mockStocks: Stock[] = [
  // Technology
  { symbol: "AAPL", name: "Apple Inc.", price: 178.50, change: 2.34, changePercent: 1.33, sector: "Technology", description: "Consumer electronics and software company" },
  { symbol: "MSFT", name: "Microsoft Corporation", price: 378.91, change: 3.21, changePercent: 0.85, sector: "Technology", description: "Software, cloud services, and hardware" },
  { symbol: "GOOGL", name: "Alphabet Inc.", price: 142.32, change: 1.45, changePercent: 1.03, sector: "Technology", description: "Search engine and cloud computing" },
  { symbol: "AMZN", name: "Amazon.com Inc.", price: 178.35, change: 5.67, changePercent: 3.28, sector: "Technology", description: "E-commerce and cloud computing" },
  { symbol: "NVDA", name: "NVIDIA Corporation", price: 495.22, change: 15.32, changePercent: 3.19, sector: "Technology", description: "Graphics processing and AI chips", trending: true },
  { symbol: "META", name: "Meta Platforms", price: 387.23, change: 8.45, changePercent: 2.23, sector: "Technology", description: "Social media and virtual reality" },
  { symbol: "TSLA", name: "Tesla Inc.", price: 242.84, change: -5.67, changePercent: -2.28, sector: "Technology", description: "Electric vehicles and energy storage" },
  { symbol: "AMD", name: "Advanced Micro Devices", price: 152.43, change: -4.21, changePercent: -2.68, sector: "Technology", description: "Semiconductor and computer processors" },
  { symbol: "INTC", name: "Intel Corporation", price: 42.35, change: -1.23, changePercent: -2.82, sector: "Technology", description: "Semiconductor and computer processors" },
  { symbol: "CRM", name: "Salesforce Inc.", price: 245.67, change: 2.89, changePercent: 1.19, sector: "Technology", description: "Customer relationship management software" },
  { symbol: "ORCL", name: "Oracle Corporation", price: 118.45, change: 1.23, changePercent: 1.05, sector: "Technology", description: "Database software and cloud services" },
  { symbol: "ADBE", name: "Adobe Inc.", price: 567.89, change: 4.56, changePercent: 0.81, sector: "Technology", description: "Creative software and digital marketing" },

  // Finance
  { symbol: "JPM", name: "JPMorgan Chase & Co.", price: 168.23, change: 1.45, changePercent: 0.87, sector: "Finance", description: "Investment banking and financial services" },
  { symbol: "BAC", name: "Bank of America Corp.", price: 32.45, change: 0.23, changePercent: 0.71, sector: "Finance", description: "Banking and financial services" },
  { symbol: "WFC", name: "Wells Fargo & Company", price: 45.67, change: -0.34, changePercent: -0.74, sector: "Finance", description: "Banking and financial services" },
  { symbol: "GS", name: "Goldman Sachs Group", price: 389.12, change: 2.34, changePercent: 0.60, sector: "Finance", description: "Investment banking and securities" },
  { symbol: "V", name: "Visa Inc.", price: 245.78, change: 1.89, changePercent: 0.78, sector: "Finance", description: "Payment processing and financial services" },
  { symbol: "MA", name: "Mastercard Inc.", price: 412.34, change: 2.45, changePercent: 0.60, sector: "Finance", description: "Payment processing and financial services" },

  // Healthcare
  { symbol: "JNJ", name: "Johnson & Johnson", price: 156.78, change: 0.89, changePercent: 0.57, sector: "Healthcare", description: "Pharmaceuticals and consumer products" },
  { symbol: "PFE", name: "Pfizer Inc.", price: 28.45, change: -0.23, changePercent: -0.80, sector: "Healthcare", description: "Pharmaceutical and biotechnology" },
  { symbol: "UNH", name: "UnitedHealth Group", price: 523.45, change: 3.45, changePercent: 0.66, sector: "Healthcare", description: "Health insurance and healthcare services" },
  { symbol: "ABBV", name: "AbbVie Inc.", price: 156.78, change: 1.23, changePercent: 0.79, sector: "Healthcare", description: "Biopharmaceutical company" },
  { symbol: "MRK", name: "Merck & Co.", price: 112.34, change: 0.67, changePercent: 0.60, sector: "Healthcare", description: "Pharmaceutical and life sciences" },

  // Consumer
  { symbol: "KO", name: "The Coca-Cola Company", price: 58.23, change: 0.34, changePercent: 0.59, sector: "Consumer", description: "Beverage manufacturing and marketing" },
  { symbol: "PEP", name: "PepsiCo Inc.", price: 167.89, change: 1.23, changePercent: 0.74, sector: "Consumer", description: "Food and beverage company" },
  { symbol: "WMT", name: "Walmart Inc.", price: 156.78, change: 0.89, changePercent: 0.57, sector: "Consumer", description: "Retail and e-commerce" },
  { symbol: "PG", name: "Procter & Gamble", price: 145.67, change: 0.78, changePercent: 0.54, sector: "Consumer", description: "Consumer goods and personal care" },
  { symbol: "NKE", name: "Nike Inc.", price: 98.45, change: 1.23, changePercent: 1.26, sector: "Consumer", description: "Athletic footwear and apparel" },

  // Energy
  { symbol: "XOM", name: "Exxon Mobil Corporation", price: 108.23, change: 1.45, changePercent: 1.36, sector: "Energy", description: "Oil and gas exploration and production" },
  { symbol: "CVX", name: "Chevron Corporation", price: 145.67, change: 2.34, changePercent: 1.63, sector: "Energy", description: "Oil and gas exploration and production" },
  { symbol: "COP", name: "ConocoPhillips", price: 112.34, change: 1.89, changePercent: 1.71, sector: "Energy", description: "Oil and gas exploration and production" },

  // Industrial
  { symbol: "BA", name: "The Boeing Company", price: 234.56, change: 3.45, changePercent: 1.49, sector: "Industrial", description: "Aerospace and defense" },
  { symbol: "CAT", name: "Caterpillar Inc.", price: 345.67, change: 2.34, changePercent: 0.68, sector: "Industrial", description: "Construction and mining equipment" },
  { symbol: "GE", name: "General Electric", price: 156.78, change: 1.23, changePercent: 0.79, sector: "Industrial", description: "Industrial and financial services" },

  // Communication
  { symbol: "DIS", name: "The Walt Disney Company", price: 98.45, change: 1.23, changePercent: 1.26, sector: "Communication", description: "Entertainment and media" },
  { symbol: "NFLX", name: "Netflix Inc.", price: 456.78, change: 5.67, changePercent: 1.26, sector: "Communication", description: "Streaming entertainment service" },
  { symbol: "CMCSA", name: "Comcast Corporation", price: 45.67, change: 0.34, changePercent: 0.75, sector: "Communication", description: "Telecommunications and media" },

  // Utilities
  { symbol: "NEE", name: "NextEra Energy", price: 78.45, change: 0.67, changePercent: 0.86, sector: "Utilities", description: "Electric utility and renewable energy" },
  { symbol: "SO", name: "Southern Company", price: 67.89, change: 0.45, changePercent: 0.67, sector: "Utilities", description: "Electric utility company" },

  // Real Estate
  { symbol: "AMT", name: "American Tower Corporation", price: 198.45, change: 1.23, changePercent: 0.62, sector: "Real Estate", description: "Real estate investment trust" },
  { symbol: "PLD", name: "Prologis Inc.", price: 123.45, change: 0.89, changePercent: 0.73, sector: "Real Estate", description: "Industrial real estate" },

  // Materials
  { symbol: "LIN", name: "Linde plc", price: 445.67, change: 2.34, changePercent: 0.53, sector: "Materials", description: "Industrial gases and engineering" },
  { symbol: "APD", name: "Air Products and Chemicals", price: 234.56, change: 1.45, changePercent: 0.62, sector: "Materials", description: "Industrial gases and chemicals" },

  // ETFs
  { symbol: "SPY", name: "SPDR S&P 500 ETF", price: 478.34, change: 2.89, changePercent: 0.61, sector: "ETF", description: "S&P 500 index fund" },
  { symbol: "QQQ", name: "Invesco QQQ Trust", price: 388.45, change: 2.34, changePercent: 0.61, sector: "ETF", description: "NASDAQ-100 index fund" },
  { symbol: "IWM", name: "iShares Russell 2000 ETF", price: 202.71, change: 1.24, changePercent: 0.62, sector: "ETF", description: "Russell 2000 small-cap index fund" },
  { symbol: "VTI", name: "Vanguard Total Stock Market ETF", price: 234.56, change: 1.45, changePercent: 0.62, sector: "ETF", description: "Total stock market index fund" },

  // Crypto (simulated)
  { symbol: "BTC", name: "Bitcoin", price: 43234.56, change: 1234.56, changePercent: 2.94, sector: "Crypto", description: "Digital cryptocurrency" },
  { symbol: "ETH", name: "Ethereum", price: 2567.89, change: 45.67, changePercent: 1.81, sector: "Crypto", description: "Digital cryptocurrency and smart contracts" },
  { symbol: "ADA", name: "Cardano", price: 0.45, change: 0.02, changePercent: 4.65, sector: "Crypto", description: "Digital cryptocurrency" },
];

export const getStockBySymbol = (symbol: string): Stock | undefined => {
  return mockStocks.find(stock => stock.symbol.toUpperCase() === symbol.toUpperCase());
};

export const searchStocks = (query: string): Stock[] => {
  if (!query.trim()) return mockStocks;
  
  const lowercaseQuery = query.toLowerCase();
  return mockStocks.filter(stock => 
    stock.symbol.toLowerCase().includes(lowercaseQuery) ||
    stock.name.toLowerCase().includes(lowercaseQuery) ||
    stock.sector.toLowerCase().includes(lowercaseQuery)
  );
};

export const getStocksBySector = (sector: string): Stock[] => {
  return mockStocks.filter(stock => stock.sector === sector);
};

export const getTrendingStocks = (): Stock[] => {
  return mockStocks.filter(stock => stock.trending);
};

export const getTopGainers = (): Stock[] => {
  return [...mockStocks]
    .filter(stock => stock.changePercent > 0)
    .sort((a, b) => b.changePercent - a.changePercent)
    .slice(0, 10);
};

export const getTopLosers = (): Stock[] => {
  return [...mockStocks]
    .filter(stock => stock.changePercent < 0)
    .sort((a, b) => a.changePercent - b.changePercent)
    .slice(0, 10);
};
