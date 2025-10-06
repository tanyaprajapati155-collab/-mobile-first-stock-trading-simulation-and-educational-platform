import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sparkles, BookOpen, BarChart, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Experience = () => {
  const navigate = useNavigate();
  const [experience, setExperience] = useState<string>("");
  const [interests, setInterests] = useState<string[]>([]);

  const experienceLevels = [
    {
      id: "beginner",
      icon: Sparkles,
      title: "Complete Beginner",
      description: "New to trading and investing",
      color: "bg-blue-500",
    },
    {
      id: "some-knowledge",
      icon: BookOpen,
      title: "Some Knowledge",
      description: "Understand basics, limited practical experience",
      color: "bg-green-500",
    },
    {
      id: "intermediate",
      icon: BarChart,
      title: "Intermediate Trader",
      description: "Have placed trades and understand markets",
      color: "bg-orange-500",
    },
    {
      id: "advanced",
      icon: TrendingUp,
      title: "Advanced Trader",
      description: "Experienced with various strategies and instruments",
      color: "bg-purple-500",
    },
  ];

  const topicInterests = [
    "Stocks",
    "Cryptocurrency",
    "Forex",
    "Options Trading",
    "Technical Analysis",
    "Fundamental Analysis",
    "Day Trading",
    "Long-term Investing",
  ];

  const toggleInterest = (interest: string) => {
    setInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background-secondary flex flex-col">
      <div className="p-6 border-b border-border bg-card">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
          <span>Step 2 of 4</span>
        </div>
        <div className="flex gap-1">
          <div className="h-1 flex-1 rounded-full bg-primary" />
          <div className="h-1 flex-1 rounded-full bg-primary" />
          <div className="h-1 flex-1 rounded-full bg-muted" />
          <div className="h-1 flex-1 rounded-full bg-muted" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        <div className="max-w-md mx-auto space-y-8">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold">What's your experience level?</h1>
            <p className="text-muted-foreground">We'll customize content to match your knowledge</p>
          </div>

          <div className="space-y-3">
            {experienceLevels.map((level) => (
              <button
                key={level.id}
                onClick={() => setExperience(level.id)}
                className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                  experience === level.id
                    ? "border-primary bg-primary/5"
                    : "border-border bg-card hover:border-primary/50"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    experience === level.id ? level.color : "bg-muted"
                  }`}>
                    <level.icon className={`h-6 w-6 ${experience === level.id ? "text-white" : ""}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold mb-1">{level.title}</h3>
                    <p className="text-sm text-muted-foreground">{level.description}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="space-y-3 pt-4">
            <h2 className="text-xl font-bold">What interests you?</h2>
            <p className="text-sm text-muted-foreground">Select all that apply</p>
            
            <div className="flex flex-wrap gap-2">
              {topicInterests.map((topic) => (
                <button
                  key={topic}
                  onClick={() => toggleInterest(topic)}
                  className={`px-4 py-2 rounded-full border-2 text-sm font-medium transition-all ${
                    interests.includes(topic)
                      ? "border-primary bg-primary text-white"
                      : "border-border bg-card hover:border-primary/50"
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 bg-card border-t border-border space-y-3">
        <Button
          onClick={() => navigate("/onboarding/portfolio-setup")}
          disabled={!experience || interests.length === 0}
          className="w-full h-14 text-base bg-gradient-to-r from-primary to-primary-light"
        >
          Continue
        </Button>
        <button
          onClick={() => navigate("/onboarding/goals")}
          className="w-full text-sm text-muted-foreground hover:text-foreground"
        >
          Back
        </button>
      </div>
    </div>
  );
};

export default Experience;
