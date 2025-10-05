import { TrendingUp, TrendingDown, PieChart, Activity, Minus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useTrading } from "@/contexts/TradingContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "sonner";

export default function Portfolio() {
  const { state, sellStock } = useTrading();
  const navigate = useNavigate();
  const [showSellDialog, setShowSellDialog] = useState(false);
  const [selectedHolding, setSelectedHolding] = useState<any>(null);
  const [sellQuantity, setSellQuantity] = useState("");

  const handleHoldingClick = (holding: any) => {
    // Navigate to trade page with selected stock
    navigate('/trade');
  };

  const handleSellClick = (holding: any, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedHolding(holding);
    setSellQuantity("");
    setShowSellDialog(true);
  };

  const confirmSell = () => {
    if (!selectedHolding) return;
    
    const quantity = parseFloat(sellQuantity);
    if (!quantity || quantity <= 0 || quantity > selectedHolding.shares) {
      toast.error("Please enter a valid quantity");
      return;
    }

    const success = sellStock(selectedHolding.symbol, quantity, selectedHolding.currentPrice);
    if (success) {
      toast.success(`Sold ${quantity} shares of ${selectedHolding.symbol}`);
      setShowSellDialog(false);
      setSelectedHolding(null);
      setSellQuantity("");
    } else {
      toast.error("Failed to sell shares");
    }
  };

  const performanceData = [
    112000, 113500, 112800, 115200, 114800, 116000, 117500, 116800, 118200,
    119500, 118900, 120500, 121200, 122800, 121500, 123000, 124200, 123500,
    125000, 124200, 125800, 126500, 125900, 127200, 126800, 128000, 127500,
    128800, 127900, state.portfolio.totalValue
  ];

  const allocation = [
    { category: "Technology", percentage: 65, color: "hsl(var(--chart-1))" },
    { category: "Healthcare", percentage: 15, color: "hsl(var(--chart-2))" },
    { category: "Finance", percentage: 12, color: "hsl(var(--chart-3))" },
    { category: "Consumer", percentage: 8, color: "hsl(var(--chart-4))" },
  ];

  const riskMetrics = [
    { label: "Portfolio Beta", value: "1.15" },
    { label: "Sharpe Ratio", value: "1.42" },
    { label: "Max Drawdown", value: "-8.3%" },
    { label: "Volatility (30d)", value: "18.5%" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border safe-top">
        <div className="px-6 py-6">
          <h1 className="text-2xl font-bold">Portfolio Analytics</h1>
          <div className="mt-4">
            <p className="text-sm text-muted-foreground">Total Value</p>
            <p className="text-3xl font-bold">${state.portfolio.totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
            <div className="flex items-center gap-2 mt-2">
              <TrendingUp className="h-4 w-4 text-profit" />
              <span className={`font-medium ${state.portfolio.totalGain >= 0 ? 'text-profit' : 'text-loss'}`}>
                {state.portfolio.totalGain >= 0 ? '+' : ''}${state.portfolio.totalGain.toLocaleString('en-US', { minimumFractionDigits: 2 })} ({state.portfolio.totalGainPercent.toFixed(2)}%)
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Performance Chart */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Performance (Last 30 Days)</h3>
          <div className="h-48 flex items-end justify-between gap-1">
            {performanceData.map((value, i) => (
              <div
                key={i}
                className="bg-gradient-to-t from-primary to-primary/50 rounded-t flex-1"
                style={{ height: `${(value / Math.max(...performanceData)) * 100}%` }}
              />
            ))}
          </div>
          <div className="flex justify-between mt-4 text-xs text-muted-foreground">
            <span>30d ago</span>
            <span>Today</span>
          </div>
        </Card>

        <Tabs defaultValue="holdings" className="w-full">
          <TabsList className="w-full grid grid-cols-3">
            <TabsTrigger value="holdings">Holdings</TabsTrigger>
            <TabsTrigger value="allocation">Allocation</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          <TabsContent value="holdings" className="space-y-3 mt-4">
            {state.portfolio.holdings.map((holding) => (
              <Card key={holding.symbol} className="p-4 cursor-pointer hover:bg-accent/50 transition-colors" onClick={() => handleHoldingClick(holding)}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-lg">{holding.symbol}</h4>
                    <p className="text-sm text-muted-foreground">{holding.shares} shares @ ${holding.avgPrice.toFixed(2)}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">${holding.currentValue.toLocaleString()}</p>
                    <p className={holding.gain >= 0 ? "text-profit text-sm" : "text-loss text-sm"}>
                      {holding.gain >= 0 ? '+' : ''}${Math.abs(holding.gain).toFixed(2)}
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Return</span>
                    <span className={holding.returnPercent >= 0 ? "text-profit font-medium" : "text-loss font-medium"}>
                      {holding.returnPercent >= 0 ? '+' : ''}{holding.returnPercent.toFixed(2)}%
                    </span>
                  </div>
                  <Progress 
                    value={Math.abs(holding.returnPercent)} 
                    className={holding.returnPercent >= 0 ? "bg-profit-light" : "bg-loss-light"}
                  />
                  <div className="flex justify-end pt-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={(e) => handleSellClick(holding, e)}
                      className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
                    >
                      <Minus className="h-4 w-4 mr-1" />
                      Sell
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="allocation" className="space-y-4 mt-4">
            <Card className="p-6">
              <h3 className="font-semibold mb-6 flex items-center gap-2">
                <PieChart className="h-5 w-5" />
                Asset Allocation
              </h3>
              <div className="space-y-4">
                {allocation.map((item) => (
                  <div key={item.category} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{item.category}</span>
                      <span className="text-muted-foreground">{item.percentage}%</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${item.percentage}%`,
                          backgroundColor: item.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-6 flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Risk Metrics
              </h3>
              <div className="space-y-4">
                {riskMetrics.map((metric) => (
                  <div key={metric.label} className="flex justify-between">
                    <span className="text-sm text-muted-foreground">{metric.label}</span>
                    <span className="font-medium">{metric.value}</span>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="history" className="space-y-3 mt-4">
            {state.portfolio.trades.map((trade, i) => (
              <Card key={i} className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center ${
                      trade.type === 'buy' ? 'bg-profit-light' : 'bg-loss-light'
                    }`}>
                      {trade.type === 'buy' ? (
                        <TrendingUp className="h-4 w-4 text-profit" />
                      ) : (
                        <TrendingDown className="h-4 w-4 text-loss" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-semibold">{trade.symbol}</h4>
                      <p className="text-xs text-muted-foreground">{trade.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{trade.shares} shares</p>
                    <p className="text-sm text-muted-foreground">${trade.price.toFixed(2)}</p>
                    <p className="text-xs text-muted-foreground">Total: ${trade.total.toFixed(2)}</p>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>

      {/* Sell Dialog */}
      <Dialog open={showSellDialog} onOpenChange={setShowSellDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Sell {selectedHolding?.symbol}</DialogTitle>
            <DialogDescription>
              How many shares would you like to sell? You currently own {selectedHolding?.shares} shares.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Quantity</label>
              <input
                type="number"
                className="w-full p-2 border border-border rounded-md bg-background"
                placeholder="Enter quantity..."
                value={sellQuantity}
                onChange={(e) => setSellQuantity(e.target.value)}
                min="1"
                max={selectedHolding?.shares}
              />
            </div>
            {sellQuantity && (
              <div className="p-3 bg-muted/50 rounded-md">
                <div className="flex justify-between text-sm">
                  <span>Estimated Value</span>
                  <span className="font-medium">
                    ${(parseFloat(sellQuantity || "0") * selectedHolding?.currentPrice).toFixed(2)}
                  </span>
                </div>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSellDialog(false)}>
              Cancel
            </Button>
            <Button 
              onClick={confirmSell}
              disabled={!sellQuantity || parseFloat(sellQuantity) <= 0 || parseFloat(sellQuantity) > (selectedHolding?.shares || 0)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Sell Shares
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
