import { useState, useEffect } from "react";
import { Search, TrendingUp, TrendingDown, Star, X } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useTrading } from "@/contexts/TradingContext";
import { useNavigate } from "react-router-dom";
import { searchStocks, getTrendingStocks, getTopGainers, getTopLosers } from "@/data/mockStocks";

export default function Markets() {
  const { state, addToWatchlist, removeFromWatchlist, setSelectedStock } = useTrading();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [showSearchResults, setShowSearchResults] = useState(false);

  const trendingStocks = getTrendingStocks();
  const topGainers = getTopGainers();
  const topLosers = getTopLosers();

  useEffect(() => {
    if (searchQuery.trim()) {
      const results = searchStocks(searchQuery).slice(0, 10);
      setSearchResults(results);
      setShowSearchResults(true);
    } else {
      setShowSearchResults(false);
    }
  }, [searchQuery]);

  const handleStockClick = (stock: any) => {
    setSelectedStock(stock);
    navigate('/trade');
  };

  const handleFavoriteToggle = (symbol: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (state.watchlist.includes(symbol)) {
      removeFromWatchlist(symbol);
    } else {
      addToWatchlist(symbol);
    }
  };

  const handleSearchResultClick = (stock: any) => {
    setSearchQuery(stock.symbol);
    setShowSearchResults(false);
    handleStockClick(stock);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border safe-top">
        <div className="px-6 py-4 space-y-4">
          <h1 className="text-2xl font-bold">Markets</h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search stocks, crypto, ETFs..." 
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => searchQuery && setShowSearchResults(true)}
            />
            {searchQuery && (
              <button
                className="absolute right-3 top-1/2 -translate-y-1/2"
                onClick={() => {
                  setSearchQuery("");
                  setShowSearchResults(false);
                }}
              >
                <X className="h-4 w-4 text-muted-foreground" />
              </button>
            )}
          </div>
          
          {/* Search Results */}
          {showSearchResults && searchResults.length > 0 && (
            <Card className="absolute top-full left-6 right-6 z-50 mt-2">
              <div className="p-2">
                {searchResults.map((stock) => (
                  <button
                    key={stock.symbol}
                    className="w-full flex items-center justify-between p-3 hover:bg-accent rounded-md"
                    onClick={() => handleSearchResultClick(stock)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="font-bold text-primary text-sm">{stock.symbol.charAt(0)}</span>
                      </div>
                      <div className="text-left">
                        <p className="font-semibold">{stock.symbol}</p>
                        <p className="text-sm text-muted-foreground">{stock.name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">${stock.price.toFixed(2)}</p>
                      <p className={`text-sm ${stock.change >= 0 ? 'text-profit' : 'text-loss'}`}>
                        {stock.change >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Market Indices */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Market Indices</h3>
          <div className="grid grid-cols-2 gap-4">
            {indices.map((index) => (
              <Card key={index.symbol} className="p-4">
                <p className="text-sm text-muted-foreground">{index.name}</p>
                <p className="text-xl font-bold mt-1">{index.value.toLocaleString()}</p>
                <div className="flex items-center gap-1 mt-2">
                  {index.change >= 0 ? (
                    <TrendingUp className="h-4 w-4 text-profit" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-loss" />
                  )}
                  <span className={index.change >= 0 ? "text-profit text-sm" : "text-loss text-sm"}>
                    {index.change >= 0 ? '+' : ''}{index.changePercent.toFixed(2)}%
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Tabbed Lists */}
        <Tabs defaultValue="trending" className="w-full">
          <TabsList className="w-full grid grid-cols-4">
            <TabsTrigger value="trending">Trending</TabsTrigger>
            <TabsTrigger value="gainers">Top Gainers</TabsTrigger>
            <TabsTrigger value="losers">Top Losers</TabsTrigger>
            <TabsTrigger value="watchlist">Watchlist</TabsTrigger>
          </TabsList>
          
          <TabsContent value="trending" className="space-y-3 mt-4">
            {trendingStocks.map((stock) => (
              <StockCard 
                key={stock.symbol} 
                stock={stock} 
                onStockClick={handleStockClick}
                onFavoriteToggle={handleFavoriteToggle}
                isFavorite={state.watchlist.includes(stock.symbol)}
              />
            ))}
          </TabsContent>
          
          <TabsContent value="gainers" className="space-y-3 mt-4">
            {topGainers.map((stock) => (
              <StockCard 
                key={stock.symbol} 
                stock={stock} 
                onStockClick={handleStockClick}
                onFavoriteToggle={handleFavoriteToggle}
                isFavorite={state.watchlist.includes(stock.symbol)}
              />
            ))}
          </TabsContent>
          
          <TabsContent value="losers" className="space-y-3 mt-4">
            {topLosers.map((stock) => (
              <StockCard 
                key={stock.symbol} 
                stock={stock} 
                onStockClick={handleStockClick}
                onFavoriteToggle={handleFavoriteToggle}
                isFavorite={state.watchlist.includes(stock.symbol)}
              />
            ))}
          </TabsContent>

          <TabsContent value="watchlist" className="space-y-3 mt-4">
            {state.watchlist.length > 0 ? (
              state.watchlist.map((symbol) => {
                const stock = searchStocks(symbol)[0];
                if (!stock) return null;
                return (
                  <StockCard 
                    key={symbol} 
                    stock={stock} 
                    onStockClick={handleStockClick}
                    onFavoriteToggle={handleFavoriteToggle}
                    isFavorite={true}
                  />
                );
              })
            ) : (
              <Card className="p-6 text-center">
                <Star className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="font-semibold mb-2">No Watchlist Items</h3>
                <p className="text-sm text-muted-foreground">
                  Add stocks to your watchlist by tapping the star icon
                </p>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

const StockCard = ({ 
  stock, 
  onStockClick, 
  onFavoriteToggle, 
  isFavorite 
}: { 
  stock: any; 
  onStockClick: (stock: any) => void;
  onFavoriteToggle: (symbol: string, e: React.MouseEvent) => void;
  isFavorite: boolean;
}) => (
  <Card className="p-4 cursor-pointer hover:bg-accent/50 transition-colors" onClick={() => onStockClick(stock)}>
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3 flex-1">
        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
          <span className="font-bold text-primary">{stock.symbol.charAt(0)}</span>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h4 className="font-semibold">{stock.symbol}</h4>
            {stock.trending && (
              <Badge variant="secondary" className="text-xs">
                <TrendingUp className="h-3 w-3 mr-1" />
                Hot
              </Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground">{stock.name}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-semibold">${stock.price.toFixed(2)}</p>
        <p className={stock.change >= 0 ? "text-profit text-sm" : "text-loss text-sm"}>
          {stock.change >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
        </p>
      </div>
      <button 
        className="ml-4"
        onClick={(e) => onFavoriteToggle(stock.symbol, e)}
      >
        <Star className={`h-5 w-5 transition-colors ${
          isFavorite 
            ? 'text-yellow-500 fill-current' 
            : 'text-muted-foreground hover:text-primary'
        }`} />
      </button>
    </div>
  </Card>
);

const indices = [
  { symbol: "SPX", name: "S&P 500", value: 4783.45, change: 28.67, changePercent: 0.60 },
  { symbol: "DJI", name: "Dow Jones", value: 37305.16, change: -45.28, changePercent: -0.12 },
  { symbol: "IXIC", name: "NASDAQ", value: 15188.39, change: 85.34, changePercent: 0.56 },
  { symbol: "RUT", name: "Russell 2000", value: 2027.07, change: 12.43, changePercent: 0.62 },
];

const trendingStocks = [
  { symbol: "NVDA", name: "NVIDIA Corporation", price: 495.22, change: 15.32, changePercent: 3.19, trending: true },
  { symbol: "TSLA", name: "Tesla, Inc.", price: 242.84, change: -5.67, changePercent: -2.28, trending: true },
  { symbol: "AAPL", name: "Apple Inc.", price: 178.50, change: 2.34, changePercent: 1.33, trending: true },
  { symbol: "META", name: "Meta Platforms", price: 387.23, change: 8.45, changePercent: 2.23, trending: true },
];

const topGainers = [
  { symbol: "NVDA", name: "NVIDIA Corporation", price: 495.22, change: 15.32, changePercent: 3.19 },
  { symbol: "AMZN", name: "Amazon.com Inc.", price: 178.35, change: 5.67, changePercent: 3.28 },
  { symbol: "META", name: "Meta Platforms", price: 387.23, change: 8.45, changePercent: 2.23 },
];

const topLosers = [
  { symbol: "TSLA", name: "Tesla, Inc.", price: 242.84, change: -5.67, changePercent: -2.28 },
  { symbol: "AMD", name: "Advanced Micro Devices", price: 152.43, change: -4.21, changePercent: -2.68 },
  { symbol: "INTC", name: "Intel Corporation", price: 42.35, change: -1.23, changePercent: -2.82 },
];
