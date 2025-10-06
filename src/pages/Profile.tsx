import { User, Settings, BookOpen, Trophy, Bell, Shield, HelpCircle, LogOut } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { useUser } from "@/contexts/UserContext";

export default function Profile() {
  const navigate = useNavigate();
  const { state } = useUser();

  const handleMenuItemClick = (path: string) => {
    navigate(path);
  };

  const handleLogout = () => {
    // Add confirmation dialog
    if (window.confirm("Are you sure you want to log out?")) {
      // Clear authentication data
      localStorage.removeItem("authToken");
      localStorage.removeItem("onboardingCompleted");
      
      // Clear any other user-related data if needed
      // localStorage.removeItem("userPreferences");
      // localStorage.removeItem("portfolioData");
      
      // Navigate to login screen
      navigate("/auth/login");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border safe-top">
        <div className="px-6 py-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarFallback className="bg-primary text-primary-foreground text-xl">
                {state.user.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h1 className="text-2xl font-bold">{state.user.name}</h1>
              <p className="text-sm text-muted-foreground">{state.user.email}</p>
              <Badge variant="secondary" className="mt-2">
                <Trophy className="h-3 w-3 mr-1" />
                {state.user.traderLevel} Trader
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card className="p-4 text-center">
            <p className="text-2xl font-bold text-primary">{state.user.totalTrades}</p>
            <p className="text-xs text-muted-foreground mt-1">Total Trades</p>
          </Card>
          <Card className="p-4 text-center">
            <p className="text-2xl font-bold text-profit">{state.user.winRate}%</p>
            <p className="text-xs text-muted-foreground mt-1">Win Rate</p>
          </Card>
          <Card className="p-4 text-center">
            <p className="text-2xl font-bold">{state.user.achievements.length}</p>
            <p className="text-xs text-muted-foreground mt-1">Achievements</p>
          </Card>
        </div>

        {/* Menu Sections */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-muted-foreground px-2">ACCOUNT</h3>
          <Card>
            <MenuItem 
              icon={User} 
              label="Personal Information" 
              onClick={() => handleMenuItemClick('/profile/personal-information')}
            />
            <MenuItem 
              icon={Shield} 
              label="Security & Privacy" 
              onClick={() => handleMenuItemClick('/profile/security-privacy')}
            />
            <MenuItem 
              icon={Bell} 
              label="Notifications" 
              onClick={() => handleMenuItemClick('/profile/notifications')}
            />
            <MenuItem 
              icon={Settings} 
              label="App Settings" 
              showBorder={false}
              onClick={() => handleMenuItemClick('/profile/app-settings')}
            />
          </Card>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-muted-foreground px-2">LEARNING</h3>
          <Card>
            <MenuItem 
              icon={BookOpen} 
              label="Trading Courses" 
              onClick={() => handleMenuItemClick('/profile/trading-courses')}
            />
            <MenuItem 
              icon={Trophy} 
              label="Achievements" 
              showBorder={false}
              onClick={() => handleMenuItemClick('/profile/achievements')}
            />
          </Card>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-muted-foreground px-2">SUPPORT</h3>
          <Card>
            <MenuItem 
              icon={HelpCircle} 
              label="Help Center" 
              onClick={() => handleMenuItemClick('/profile/help-center')}
            />
            <MenuItem 
              icon={LogOut} 
              label="Log Out" 
              showBorder={false}
              onClick={handleLogout}
            />
          </Card>
        </div>

        {/* App Version */}
        <div className="text-center text-sm text-muted-foreground pt-4">
          <p>TradeSimulator Pro v1.0.0</p>
          <p className="mt-1">Paper Trading Mode Active</p>
        </div>
      </div>
    </div>
  );
}

const MenuItem = ({ 
  icon: Icon, 
  label, 
  showBorder = true,
  onClick
}: { 
  icon: any; 
  label: string; 
  showBorder?: boolean;
  onClick?: () => void;
}) => (
  <button 
    className={`w-full flex items-center justify-between p-4 hover:bg-accent transition-smooth ${showBorder ? 'border-b border-border' : ''}`}
    onClick={onClick}
  >
    <div className="flex items-center gap-3">
      <Icon className="h-5 w-5 text-muted-foreground" />
      <span className="font-medium">{label}</span>
    </div>
    <span className="text-muted-foreground">›</span>
  </button>
);
