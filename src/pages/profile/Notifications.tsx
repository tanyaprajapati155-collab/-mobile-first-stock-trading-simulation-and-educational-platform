import { Bell, Smartphone, Mail, Volume2, VolumeX } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { BackButton } from "@/components/Layout/BackButton";
import { useUser } from "@/contexts/UserContext";

export default function Notifications() {
  const { state, updateNotifications } = useUser();

  const handleToggle = (key: string, value: boolean) => {
    updateNotifications({ [key]: value });
  };

  const notificationSettings = [
    {
      key: "tradeAlerts",
      title: "Trade Alerts",
      description: "Get notified when your trades are executed",
      icon: <Bell className="h-5 w-5" />,
    },
    {
      key: "priceAlerts",
      title: "Price Alerts",
      description: "Receive alerts when stocks reach target prices",
      icon: <Volume2 className="h-5 w-5" />,
    },
    {
      key: "marketNews",
      title: "Market News",
      description: "Daily market updates and news",
      icon: <Mail className="h-5 w-5" />,
    },
    {
      key: "achievements",
      title: "Achievements",
      description: "Celebrate your trading milestones",
      icon: <Bell className="h-5 w-5" />,
    },
    {
      key: "weeklyReport",
      title: "Weekly Report",
      description: "Summary of your trading performance",
      icon: <Mail className="h-5 w-5" />,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border safe-top">
        <div className="px-6 py-4 flex items-center gap-4">
          <BackButton />
          <div>
            <h1 className="text-2xl font-bold">Notifications</h1>
            <p className="text-sm text-muted-foreground">Manage your notification preferences</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Push Notifications */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Smartphone className="h-5 w-5" />
            Push Notifications
          </h3>
          <div className="space-y-4">
            {notificationSettings.map((setting) => (
              <div key={setting.key} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {setting.icon}
                  <div>
                    <p className="font-medium">{setting.title}</p>
                    <p className="text-sm text-muted-foreground">{setting.description}</p>
                  </div>
                </div>
                <Switch
                  checked={state.settings.notifications[setting.key as keyof typeof state.settings.notifications]}
                  onCheckedChange={(checked) => handleToggle(setting.key, checked)}
                />
              </div>
            ))}
          </div>
        </Card>

        {/* Email Notifications */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Mail className="h-5 w-5" />
            Email Notifications
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Daily Digest</p>
                <p className="text-sm text-muted-foreground">Daily summary of market activity</p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Weekly Report</p>
                <p className="text-sm text-muted-foreground">Weekly performance summary</p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Product Updates</p>
                <p className="text-sm text-muted-foreground">New features and improvements</p>
              </div>
              <Switch />
            </div>
          </div>
        </Card>

        {/* Quiet Hours */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <VolumeX className="h-5 w-5" />
            Quiet Hours
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Enable Quiet Hours</p>
                <p className="text-sm text-muted-foreground">Pause notifications during set hours</p>
              </div>
              <Switch />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Start Time</label>
                <input
                  type="time"
                  className="w-full mt-1 p-2 border border-border rounded-md bg-background"
                  defaultValue="22:00"
                />
              </div>
              <div>
                <label className="text-sm font-medium">End Time</label>
                <input
                  type="time"
                  className="w-full mt-1 p-2 border border-border rounded-md bg-background"
                  defaultValue="08:00"
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Notification Frequency */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Notification Frequency</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Real-time</p>
                <p className="text-sm text-muted-foreground">Immediate notifications</p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Batched</p>
                <p className="text-sm text-muted-foreground">Group notifications together</p>
              </div>
              <Switch />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
