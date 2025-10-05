import { useState, useEffect } from "react";
import { Search, TrendingUp, DollarSign, Info, X } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useTrading } from "@/contexts/TradingContext";
import { useUser } from "@/contexts/UserContext";
import { searchStocks, getStockBySymbol } from "@/data/mockStocks";
import { checkAchievements } from "@/utils/achievements";
import { toast } from "sonner";

export default function Trade() {
  const { state, buyStock, sellStock, setSelectedStock } = useTrading();
  const { state: userState, incrementTrades, updateWinRate, unlockAchievement } = useUser();
  const [orderType, setOrderType] = useState<"market" | "limit">("market");
  const [quantity, setQuantity] = useState("");
  const [limitPrice, setLimitPrice] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [pendingTrade, setPendingTrade] = useState<{type: 'buy' | 'sell', symbol: string, shares: number, price: number} | null>(null);

  const selectedStock = state.selectedStock || {
    symbol: "AAPL",
    name: "Apple Inc.",
    price: 178.50,
    change: 2.34,
    changePercent: 1.33,
  };

  useEffect(() => {
    if (searchQuery.trim()) {
      const results = searchStocks(searchQuery).slice(0, 5);
      setSearchResults(results);
      setShowSearchResults(true);
    } else {
      setShowSearchResults(false);
    }
  }, [searchQuery]);

  const handleStockSelect = (stock: any) => {
    setSelectedStock(stock);
    setSearchQuery(stock.symbol);
    setShowSearchResults(false);
  };

  const handleTrade = (type: 'buy' | 'sell') => {
    const shares = parseFloat(quantity);
    if (!shares || shares <= 0) {
      toast.error("Please enter a valid quantity");
      return;
    }

    const price = orderType === "limit" ? parseFloat(limitPrice) : selectedStock.price;
    if (orderType === "limit" && (!price || price <= 0)) {
      toast.error("Please enter a valid limit price");
      return;
    }

    setPendingTrade({ type, symbol: selectedStock.symbol, shares, price });
    setShowConfirmDialog(true);
  };

  const confirmTrade = () => {
    if (!pendingTrade) return;

    const { type, symbol, shares, price } = pendingTrade;
    let success = false;

    if (type === 'buy') {
      success = buyStock(symbol, shares, price);
      if (success) {
        toast.success(`Buy order placed for ${shares} shares of ${symbol}`, {
          description: `Order type: ${orderType.toUpperCase()}`,
        });
      } else {
        toast.error("Insufficient buying power");
        return;
      }
    } else {
      success = sellStock(symbol, shares, price);
      if (success) {
        toast.success(`Sell order placed for ${shares} shares of ${symbol}`, {
          description: `Order type: ${orderType.toUpperCase()}`,
        });
      } else {
        toast.error("Insufficient shares to sell");
        return;
      }
    }

    if (success) {
      incrementTrades();
      
      // Update win rate
      const profitableTrades = state.portfolio.trades.filter(trade => {
        const holding = state.portfolio.holdings.find(h => h.symbol === trade.symbol);
        if (!holding) return false;
        return trade.type === 'buy' ? holding.currentPrice > trade.price : trade.price > holding.avgPrice;
      }).length;
      const newWinRate = ((profitableTrades + (type === 'buy' ? 1 : 0)) / (state.portfolio.trades.length + 1)) * 100;
      updateWinRate(newWinRate);

      // Check achievements
      const achievements = checkAchievements(
        [...state.portfolio.trades, { id: Date.now().toString(), symbol, type, shares, price, date: new Date().toISOString().split('T')[0], total: shares * price }],
        state.portfolio.holdings,
        state.portfolio.totalValue
      );
      
      achievements.forEach(achievement => {
        if (achievement.unlocked && !userState.user.achievements.includes(achievement.id)) {
          unlockAchievement(achievement.id);
          toast.success(`Achievement Unlocked: ${achievement.title}!`, {
            description: achievement.description,
          });
        }
      });
    }

    setShowConfirmDialog(false);
    setPendingTrade(null);
    setQuantity("");
    setLimitPrice("");
  };

  const totalCost = parseFloat(quantity || "0") * selectedStock.price;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border safe-top">
        <div className="px-6 py-4 space-y-4">
          <h1 className="text-2xl font-bold">Trade</h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search symbol..." 
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => searchQuery && setShowSearchResults(true)}
            />
            {searchQuery && (
              <Button
                variant="ghost"
                size="sm"
                className="absolute right-1 top-1/2 -translate-y-1/2 h-6 w-6 p-0"
                onClick={() => {
                  setSearchQuery("");
                  setShowSearchResults(false);
                }}
              >
                <X className="h-3 w-3" />
              </Button>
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
                    onClick={() => handleStockSelect(stock)}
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
        {/* Selected Stock */}
        <Card className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold">{selectedStock.symbol}</h2>
              <p className="text-sm text-muted-foreground">{selectedStock.name}</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">${selectedStock.price.toFixed(2)}</p>
              <p className={`text-sm ${selectedStock.change >= 0 ? 'text-profit' : 'text-loss'}`}>
                {selectedStock.change >= 0 ? '+' : ''}${selectedStock.change.toFixed(2)} ({selectedStock.changePercent.toFixed(2)}%)
              </p>
            </div>
          </div>

          {/* Simple Chart Placeholder */}
          <div className="h-32 bg-gradient-to-r from-profit/10 to-profit/30 rounded-lg flex items-end justify-around p-4">
            {[65, 59, 80, 81, 76, 85, 90, 88, 95, 89, 92, 98].map((height, i) => (
              <div
                key={i}
                className="bg-profit w-2 rounded-t"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </Card>

        {/* Order Form */}
        <Tabs value={orderType} onValueChange={(v) => setOrderType(v as "market" | "limit")}>
          <TabsList className="w-full grid grid-cols-2">
            <TabsTrigger value="market">Market Order</TabsTrigger>
            <TabsTrigger value="limit">Limit Order</TabsTrigger>
          </TabsList>

          <div className="mt-6 space-y-4">
            {/* Quantity */}
            <div className="space-y-2">
              <Label>Quantity (Shares)</Label>
              <Input
                type="number"
                placeholder="0"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                min="1"
              />
            </div>

            {/* Limit Price */}
            {orderType === "limit" && (
              <div className="space-y-2">
                <Label>Limit Price</Label>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={limitPrice}
                  onChange={(e) => setLimitPrice(e.target.value)}
                  min="0.01"
                  step="0.01"
                />
              </div>
            )}

            {/* Order Summary */}
            <Card className="p-4 bg-muted/50">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Order Type</span>
                  <span className="font-medium">{orderType.toUpperCase()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Estimated Cost</span>
                  <span className="font-medium">
                    ${totalCost.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Commission</span>
                  <span className="font-medium">$0.00</span>
                </div>
              </div>
            </Card>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <Button 
                size="lg" 
                className="gradient-profit text-white"
                onClick={() => handleTrade('buy')}
                disabled={!quantity || parseFloat(quantity) <= 0}
              >
                <TrendingUp className="h-4 w-4 mr-2" />
                Buy
              </Button>
              <Button 
                size="lg" 
                variant="destructive"
                onClick={() => handleTrade('sell')}
                disabled={!quantity || parseFloat(quantity) <= 0}
              >
                <TrendingUp className="h-4 w-4 mr-2 rotate-180" />
                Sell
              </Button>
            </div>
          </div>
        </Tabs>

        {/* Buying Power */}
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Buying Power</span>
            </div>
            <span className="font-semibold">${state.portfolio.buyingPower.toLocaleString()}</span>
          </div>
        </Card>

        {/* Info Banner */}
        <Card className="p-4 bg-info-light border-info">
          <div className="flex gap-3">
            <Info className="h-5 w-5 text-info flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-info mb-1">Paper Trading Mode</p>
              <p className="text-muted-foreground">
                You're trading with virtual money. No real funds are at risk.
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Trade</DialogTitle>
            <DialogDescription>
              Are you sure you want to {pendingTrade?.type} {pendingTrade?.shares} shares of {pendingTrade?.symbol} at ${pendingTrade?.price.toFixed(2)}?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowConfirmDialog(false)}>
              Cancel
            </Button>
            <Button onClick={confirmTrade}>
              Confirm {pendingTrade?.type === 'buy' ? 'Buy' : 'Sell'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
