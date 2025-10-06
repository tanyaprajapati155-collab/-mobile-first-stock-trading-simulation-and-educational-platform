import { Button } from "@/components/ui/button";
import { TrendingUp, Shield, Brain, Award } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Welcome = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: TrendingUp,
      title: "Real Market Data",
      description: "Practice with live market prices from global exchanges",
    },
    {
      icon: Shield,
      title: "Risk-Free Trading",
      description: "Learn without risking real money in a simulated environment",
    },
    {
      icon: Brain,
      title: "Learn as You Trade",
      description: "Interactive lessons and insights to build trading skills",
    },
    {
      icon: Award,
      title: "Track Your Progress",
      description: "Detailed analytics and performance metrics to improve",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background-secondary to-background flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center p-6 pt-16">
        <div className="w-full max-w-md space-y-8">
          {/* Logo/Icon */}
          <div className="text-center space-y-4">
            <div className="w-24 h-24 bg-gradient-to-br from-primary to-primary-light rounded-3xl mx-auto flex items-center justify-center shadow-2xl shadow-primary/20">
              <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl font-bold mb-2">Welcome to SimuTrade</h1>
              <p className="text-muted-foreground">Master trading without the risk</p>
            </div>
          </div>

          {/* Features */}
          <div className="space-y-4">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Action */}
      <div className="p-6 space-y-3 bg-card border-t border-border">
        <Button
          onClick={() => navigate("/onboarding/goals")}
          className="w-full h-14 text-base bg-gradient-to-r from-primary to-primary-light"
        >
          Get Started
        </Button>
        <button
          onClick={() => navigate("/")}
          className="w-full text-sm text-muted-foreground hover:text-foreground"
        >
          Skip for now
        </button>
      </div>
    </div>
  );
};

export default Welcome;
