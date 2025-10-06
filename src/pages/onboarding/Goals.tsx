import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Target, GraduationCap, TrendingUp, Users, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Goals = () => {
  const navigate = useNavigate();
  const [selectedGoal, setSelectedGoal] = useState<string>("");
  const [riskTolerance, setRiskTolerance] = useState<string>("");

  const goals = [
    {
      id: "learn",
      icon: GraduationCap,
      title: "Learn Trading Basics",
      description: "Build fundamental knowledge and understanding",
    },
    {
      id: "practice",
      icon: Target,
      title: "Practice Strategies",
      description: "Test and refine trading techniques risk-free",
    },
    {
      id: "prepare",
      icon: TrendingUp,
      title: "Prepare for Real Trading",
      description: "Build confidence before investing real money",
    },
    {
      id: "compete",
      icon: Users,
      title: "Compete & Challenge",
      description: "Join competitions and compare with others",
    },
  ];

  const riskLevels = [
    { id: "conservative", label: "Conservative", description: "Minimize losses, steady growth" },
    { id: "moderate", label: "Moderate", description: "Balanced risk and reward" },
    { id: "aggressive", label: "Aggressive", description: "Higher risk for potential gains" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background-secondary flex flex-col">
      <div className="p-6 border-b border-border bg-card">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
          <span>Step 1 of 4</span>
        </div>
        <div className="flex gap-1">
          <div className="h-1 flex-1 rounded-full bg-primary" />
          <div className="h-1 flex-1 rounded-full bg-muted" />
          <div className="h-1 flex-1 rounded-full bg-muted" />
          <div className="h-1 flex-1 rounded-full bg-muted" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        <div className="max-w-md mx-auto space-y-8">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold">What's your main goal?</h1>
            <p className="text-muted-foreground">This helps us personalize your experience</p>
          </div>

          <div className="space-y-3">
            {goals.map((goal) => (
              <button
                key={goal.id}
                onClick={() => setSelectedGoal(goal.id)}
                className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                  selectedGoal === goal.id
                    ? "border-primary bg-primary/5"
                    : "border-border bg-card hover:border-primary/50"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    selectedGoal === goal.id ? "bg-primary text-white" : "bg-muted"
                  }`}>
                    <goal.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold mb-1">{goal.title}</h3>
                    <p className="text-sm text-muted-foreground">{goal.description}</p>
                  </div>
                  {selectedGoal === goal.id && (
                    <ChevronRight className="h-5 w-5 text-primary flex-shrink-0" />
                  )}
                </div>
              </button>
            ))}
          </div>

          <div className="space-y-3 pt-4">
            <h2 className="text-xl font-bold">Risk Tolerance</h2>
            <p className="text-sm text-muted-foreground">How comfortable are you with market volatility?</p>
            
            {riskLevels.map((level) => (
              <button
                key={level.id}
                onClick={() => setRiskTolerance(level.id)}
                className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                  riskTolerance === level.id
                    ? "border-primary bg-primary/5"
                    : "border-border bg-card hover:border-primary/50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold mb-1">{level.label}</h3>
                    <p className="text-sm text-muted-foreground">{level.description}</p>
                  </div>
                  {riskTolerance === level.id && (
                    <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                      <div className="w-2 h-2 rounded-full bg-white" />
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-6 bg-card border-t border-border">
        <Button
          onClick={() => navigate("/onboarding/experience")}
          disabled={!selectedGoal || !riskTolerance}
          className="w-full h-14 text-base bg-gradient-to-r from-primary to-primary-light"
        >
          Continue
        </Button>
      </div>
    </div>
  );
};

export default Goals;
