import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Home, TrendingUp, ShoppingCart, PieChart, User, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Tutorial = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);

  const tutorialSteps = [
    {
      icon: Home,
      title: "Dashboard Overview",
      description: "Your command center for portfolio tracking and market updates",
      features: [
        "View your total portfolio value and daily performance",
        "See market snapshots and trending stocks",
        "Quick access to recent trades and news",
      ],
    },
    {
      icon: TrendingUp,
      title: "Explore Markets",
      description: "Discover and analyze thousands of stocks and cryptocurrencies",
      features: [
        "Search and filter assets by sector, performance, or volume",
        "View real-time price charts with technical indicators",
        "Read latest news and market analysis",
      ],
    },
    {
      icon: ShoppingCart,
      title: "Place Your First Trade",
      description: "Execute trades with market, limit, and advanced order types",
      features: [
        "Choose your order type and set price targets",
        "Review trade impact and fees before confirming",
        "Track order status in real-time",
      ],
    },
    {
      icon: PieChart,
      title: "Monitor Portfolio",
      description: "Analyze your holdings and track performance metrics",
      features: [
        "See detailed breakdown of all your positions",
        "View performance charts and risk analytics",
        "Generate reports for tax and analysis",
      ],
    },
    {
      icon: User,
      title: "Profile & Learning",
      description: "Customize settings and access educational resources",
      features: [
        "Complete interactive lessons and challenges",
        "Track achievements and milestones",
        "Manage account settings and security",
      ],
    },
  ];

  const currentTutorial = tutorialSteps[currentStep];
  const isLastStep = currentStep === tutorialSteps.length - 1;

  const handleNext = () => {
    if (isLastStep) {
      // Mark onboarding as completed
      localStorage.setItem("onboardingCompleted", "true");
      navigate("/");
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background-secondary flex flex-col">
      <div className="p-6 border-b border-border bg-card">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
          <span>Step 4 of 4 - Feature Tutorial</span>
        </div>
        <div className="flex gap-1">
          <div className="h-1 flex-1 rounded-full bg-primary" />
          <div className="h-1 flex-1 rounded-full bg-primary" />
          <div className="h-1 flex-1 rounded-full bg-primary" />
          <div className="h-1 flex-1 rounded-full bg-primary" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-md mx-auto space-y-8">
          {/* Step Indicator */}
          <div className="flex justify-center gap-2">
            {tutorialSteps.map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all ${
                  index === currentStep ? "w-8 bg-primary" : "w-2 bg-muted"
                }`}
              />
            ))}
          </div>

          {/* Icon */}
          <div className="flex justify-center">
            <div className="w-24 h-24 bg-gradient-to-br from-primary to-primary-light rounded-3xl flex items-center justify-center shadow-2xl shadow-primary/20">
              <currentTutorial.icon className="w-12 h-12 text-white" />
            </div>
          </div>

          {/* Content */}
          <div className="text-center space-y-3">
            <h1 className="text-2xl font-bold">{currentTutorial.title}</h1>
            <p className="text-muted-foreground">{currentTutorial.description}</p>
          </div>

          {/* Features */}
          <div className="space-y-3">
            {currentTutorial.features.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border"
              >
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="h-4 w-4 text-primary" />
                </div>
                <p className="text-sm flex-1">{feature}</p>
              </div>
            ))}
          </div>

          {isLastStep && (
            <div className="bg-gradient-to-r from-primary/10 to-primary-light/10 border border-primary/20 rounded-xl p-6 text-center space-y-2">
              <h3 className="font-semibold text-lg">You're All Set! 🎉</h3>
              <p className="text-sm text-muted-foreground">
                Start your trading journey with virtual capital and zero risk
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="p-6 bg-card border-t border-border space-y-3">
        <Button
          onClick={handleNext}
          className="w-full h-14 text-base bg-gradient-to-r from-primary to-primary-light"
        >
          {isLastStep ? "Start Trading" : "Next"}
        </Button>
        <div className="flex gap-3">
          {currentStep > 0 && (
            <button
              onClick={() => setCurrentStep(currentStep - 1)}
              className="flex-1 text-sm text-muted-foreground hover:text-foreground"
            >
              Back
            </button>
          )}
          <button
            onClick={() => navigate("/")}
            className="flex-1 text-sm text-muted-foreground hover:text-foreground"
          >
            Skip Tutorial
          </button>
        </div>
      </div>
    </div>
  );
};

export default Tutorial;
