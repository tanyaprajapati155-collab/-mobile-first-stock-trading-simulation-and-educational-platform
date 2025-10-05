import { Trophy, Lock, Star, Target, TrendingUp, Award } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BackButton } from "@/components/Layout/BackButton";
import { useUser } from "@/contexts/UserContext";
import { useTrading } from "@/contexts/TradingContext";
import { achievements, checkAchievements } from "@/utils/achievements";

export default function Achievements() {
  const { state: userState } = useUser();
  const { state: tradingState } = useTrading();
  
  const userAchievements = checkAchievements(
    tradingState.portfolio.trades,
    tradingState.portfolio.holdings,
    tradingState.portfolio.totalValue
  );

  const unlockedCount = userAchievements.filter(a => a.unlocked).length;
  const totalCount = userAchievements.length;

  const getAchievementIcon = (achievement: any) => {
    if (achievement.unlocked) {
      return <Trophy className="h-8 w-8 text-yellow-500" />;
    }
    return <Lock className="h-8 w-8 text-muted-foreground" />;
  };

  const getAchievementCardStyle = (achievement: any) => {
    if (achievement.unlocked) {
      return "border-yellow-200 bg-yellow-50";
    }
    return "border-border bg-muted/30";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border safe-top">
        <div className="px-6 py-4 flex items-center gap-4">
          <BackButton />
          <div>
            <h1 className="text-2xl font-bold">Achievements</h1>
            <p className="text-sm text-muted-foreground">Track your trading milestones</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Achievement Overview */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Your Progress</h3>
          <div className="space-y-4">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">
                {unlockedCount}/{totalCount}
              </div>
              <p className="text-muted-foreground">Achievements Unlocked</p>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Overall Progress</span>
                <span>{Math.round((unlockedCount / totalCount) * 100)}%</span>
              </div>
              <Progress value={(unlockedCount / totalCount) * 100} className="h-2" />
            </div>
          </div>
        </Card>

        {/* Recent Achievements */}
        {unlockedCount > 0 && (
          <Card className="p-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Star className="h-5 w-5 text-yellow-500" />
              Recent Achievements
            </h3>
            <div className="space-y-3">
              {userAchievements
                .filter(a => a.unlocked)
                .slice(0, 3)
                .map((achievement) => (
                  <div key={achievement.id} className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                    <Trophy className="h-5 w-5 text-yellow-600" />
                    <div className="flex-1">
                      <p className="font-medium">{achievement.title}</p>
                      <p className="text-sm text-muted-foreground">{achievement.description}</p>
                    </div>
                    <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                      Unlocked
                    </Badge>
                  </div>
                ))}
            </div>
          </Card>
        )}

        {/* All Achievements */}
        <div className="space-y-4">
          <h3 className="font-semibold">All Achievements</h3>
          {userAchievements.map((achievement) => (
            <Card key={achievement.id} className={`p-6 ${getAchievementCardStyle(achievement)}`}>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  {getAchievementIcon(achievement)}
                </div>
                
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold">{achievement.title}</h4>
                    {achievement.unlocked && (
                      <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                        <Award className="h-3 w-3 mr-1" />
                        Unlocked
                      </Badge>
                    )}
                  </div>
                  
                  <p className="text-sm text-muted-foreground">
                    {achievement.description}
                  </p>
                  
                  {achievement.maxProgress && achievement.maxProgress > 1 && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Progress</span>
                        <span>{achievement.progress || 0}/{achievement.maxProgress}</span>
                      </div>
                      <Progress 
                        value={achievement.unlocked ? 100 : ((achievement.progress || 0) / achievement.maxProgress) * 100} 
                        className="h-1" 
                      />
                    </div>
                  )}
                  
                  {achievement.unlockedAt && (
                    <p className="text-xs text-muted-foreground">
                      Unlocked on {new Date(achievement.unlockedAt).toLocaleDateString()}
                    </p>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Achievement Categories */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Achievement Categories</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <Target className="h-6 w-6 mx-auto mb-2 text-primary" />
              <p className="font-medium">Trading</p>
              <p className="text-sm text-muted-foreground">
                {userAchievements.filter(a => a.id.includes('trade') && a.unlocked).length} unlocked
              </p>
            </div>
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <TrendingUp className="h-6 w-6 mx-auto mb-2 text-profit" />
              <p className="font-medium">Performance</p>
              <p className="text-sm text-muted-foreground">
                {userAchievements.filter(a => (a.id.includes('profit') || a.id.includes('growth')) && a.unlocked).length} unlocked
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
