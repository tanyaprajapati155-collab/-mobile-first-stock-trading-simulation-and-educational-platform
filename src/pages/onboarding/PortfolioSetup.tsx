import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DollarSign, Info } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Slider } from "@/components/ui/slider";

const PortfolioSetup = () => {
  const navigate = useNavigate();
  const [startingCapital, setStartingCapital] = useState("10000");
  const [portfolioName, setPortfolioName] = useState("My Trading Portfolio");

  const presetAmounts = [
    { label: "$5K", value: "5000" },
    { label: "$10K", value: "10000" },
    { label: "$25K", value: "25000" },
    { label: "$50K", value: "50000" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background-secondary flex flex-col">
      <div className="p-6 border-b border-border bg-card">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
          <span>Step 3 of 4</span>
        </div>
        <div className="flex gap-1">
          <div className="h-1 flex-1 rounded-full bg-primary" />
          <div className="h-1 flex-1 rounded-full bg-primary" />
          <div className="h-1 flex-1 rounded-full bg-primary" />
          <div className="h-1 flex-1 rounded-full bg-muted" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        <div className="max-w-md mx-auto space-y-8">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold">Setup Your Virtual Portfolio</h1>
            <p className="text-muted-foreground">Configure your starting virtual capital</p>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Portfolio Name</label>
              <Input
                value={portfolioName}
                onChange={(e) => setPortfolioName(e.target.value)}
                placeholder="My Trading Portfolio"
                className="h-12"
              />
            </div>

            <div className="space-y-4">
              <label className="text-sm font-medium">Starting Virtual Capital</label>
              
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="number"
                  value={startingCapital}
                  onChange={(e) => setStartingCapital(e.target.value)}
                  className="pl-10 h-14 text-2xl font-bold"
                  min="1000"
                  max="1000000"
                  step="1000"
                />
              </div>

              <div className="grid grid-cols-4 gap-2">
                {presetAmounts.map((preset) => (
                  <button
                    key={preset.value}
                    onClick={() => setStartingCapital(preset.value)}
                    className={`px-3 py-2 rounded-lg border-2 text-sm font-medium transition-all ${
                      startingCapital === preset.value
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <Slider
                value={[parseInt(startingCapital)]}
                onValueChange={(value) => setStartingCapital(value[0].toString())}
                min={1000}
                max={100000}
                step={1000}
                className="w-full"
              />
            </div>

            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h3 className="font-semibold text-sm">Why starting capital matters</h3>
                  <p className="text-xs text-muted-foreground">
                    Your starting capital affects position sizing, risk management, and the types of strategies
                    you can practice. A realistic amount helps simulate actual trading conditions.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-4">
              <h3 className="font-semibold">Summary</h3>
              <div className="bg-card border border-border rounded-lg p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Portfolio Name</span>
                  <span className="font-medium">{portfolioName}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Starting Capital</span>
                  <span className="font-bold text-primary">
                    ${parseInt(startingCapital).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Currency</span>
                  <span className="font-medium">USD</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 bg-card border-t border-border space-y-3">
        <Button
          onClick={() => navigate("/onboarding/tutorial")}
          disabled={!portfolioName || parseInt(startingCapital) < 1000}
          className="w-full h-14 text-base bg-gradient-to-r from-primary to-primary-light"
        >
          Continue
        </Button>
        <button
          onClick={() => navigate("/onboarding/experience")}
          className="w-full text-sm text-muted-foreground hover:text-foreground"
        >
          Back
        </button>
      </div>
    </div>
  );
};

export default PortfolioSetup;
