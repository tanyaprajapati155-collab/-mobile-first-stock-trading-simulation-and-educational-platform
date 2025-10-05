import { useState } from "react";
import { ArrowUpRight, ArrowDownRight, Plus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTrading } from "@/contexts/TradingContext";
import { toast } from "sonner";

export default function Dashboard() {
  const { state, addFunds } = useTrading();
  const [isAddFundsOpen, setIsAddFundsOpen] = useState(false);
  const [customAmount, setCustomAmount] = useState("");

  const handleAddFunds = (amount: number) => {
    addFunds(amount);
    toast.success(`Added $${amount.toLocaleString()} to your account`);
    setIsAddFundsOpen(false);
    setCustomAmount("");
  };

  const handleCustomAmount = () => {
    const amount = parseFloat(customAmount);
    if (amount > 0 && amount <= 100000) {
      handleAddFunds(amount);
    } else {
      toast.error("Please enter a valid amount between $1 and $100,000");
    }
  };

  const presetAmounts = [1000, 5000, 10000, 25000];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border safe-top">
        <div className="px-6 py-4">
          <h1 className="text-2xl font-bold">Portfolio</h1>
          <p className="text-sm text-muted-foreground mt-1">Welcome back, Trader</p>
        </div>
      </div>

      {/* Portfolio Value Card */}
      <div className="p-6 space-y-6">
        <Card className="p-6 gradient-primary text-white">
          <div className="space-y-4">
            <div>
              <p className="text-sm opacity-90">Total Portfolio Value</p>
              <h2 className="text-4xl font-bold mt-1">
                ${state.portfolio.totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              {state.portfolio.totalGain >= 0 ? (
                <ArrowUpRight className="h-5 w-5" />
              ) : (
                <ArrowDownRight className="h-5 w-5" />
              )}
              <span className="text-lg font-semibold">
                ${Math.abs(state.portfolio.totalGain).toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
              <span className="text-sm opacity-90">
                ({state.portfolio.totalGain >= 0 ? '+' : ''}{state.portfolio.totalGainPercent.toFixed(2)}%) total
              </span>
            </div>
            <Dialog open={isAddFundsOpen} onOpenChange={setIsAddFundsOpen}>
              <DialogTrigger asChild>
                <Button variant="secondary" className="w-full mt-4">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Funds
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Add Funds</DialogTitle>
                  <DialogDescription>
                    Add virtual money to your paper trading account.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium">Quick Amounts</Label>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      {presetAmounts.map((amount) => (
                        <Button
                          key={amount}
                          variant="outline"
                          onClick={() => handleAddFunds(amount)}
                          className="h-10"
                        >
                          ${amount.toLocaleString()}
                        </Button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="customAmount">Custom Amount</Label>
                    <Input
                      id="customAmount"
                      type="number"
                      placeholder="Enter amount..."
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      min="1"
                      max="100000"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsAddFundsOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleCustomAmount} disabled={!customAmount}>
                    Add Funds
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4">
            <p className="text-sm text-muted-foreground">Buying Power</p>
            <p className="text-2xl font-bold mt-1">${state.portfolio.buyingPower.toLocaleString()}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-muted-foreground">Total Gain</p>
            <p className={`text-2xl font-bold mt-1 ${state.portfolio.totalGain >= 0 ? 'text-profit' : 'text-loss'}`}>
              {state.portfolio.totalGain >= 0 ? '+' : ''}${state.portfolio.totalGain.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </p>
          </Card>
        </div>

        {/* Holdings */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Your Holdings</h3>
          <div className="space-y-3">
            {state.portfolio.holdings.map((holding) => (
              <Card key={holding.symbol} className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="font-bold text-primary">{holding.symbol.charAt(0)}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold">{holding.symbol}</h4>
                      <p className="text-sm text-muted-foreground">{holding.shares} shares</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">${holding.currentPrice.toFixed(2)}</p>
                    <p className={holding.gain >= 0 ? "text-profit text-sm" : "text-loss text-sm"}>
                      {holding.gain >= 0 ? '+' : ''}{holding.returnPercent.toFixed(2)}%
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Market Movers */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Top Movers</h3>
          <div className="space-y-3">
            {marketMovers.map((stock) => (
              <Card key={stock.symbol} className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold">{stock.symbol}</h4>
                    <p className="text-sm text-muted-foreground">{stock.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">${stock.price.toFixed(2)}</p>
                    <p className={stock.change >= 0 ? "text-profit text-sm" : "text-loss text-sm"}>
                      {stock.change >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const marketMovers = [
  { symbol: "NVDA", name: "NVIDIA Corp", price: 495.22, change: 15.32, changePercent: 3.19 },
  { symbol: "AMD", name: "Advanced Micro", price: 152.43, change: -4.21, changePercent: -2.68 },
  { symbol: "AMZN", name: "Amazon.com", price: 178.35, change: 5.67, changePercent: 3.28 },
];
