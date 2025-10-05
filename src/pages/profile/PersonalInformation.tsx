import { useState } from "react";
import { User, Save, Camera } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { BackButton } from "@/components/Layout/BackButton";
import { useUser } from "@/contexts/UserContext";
import { toast } from "sonner";

export default function PersonalInformation() {
  const { state, updateUser } = useUser();
  const [formData, setFormData] = useState({
    name: state.user.name,
    email: state.user.email,
    traderLevel: state.user.traderLevel,
  });

  const handleSave = () => {
    updateUser(formData);
    toast.success("Profile updated successfully");
  };

  const traderLevels = [
    { value: "Beginner", label: "Beginner" },
    { value: "Intermediate", label: "Intermediate" },
    { value: "Advanced", label: "Advanced" },
    { value: "Expert", label: "Expert" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border safe-top">
        <div className="px-6 py-4 flex items-center gap-4">
          <BackButton />
          <div>
            <h1 className="text-2xl font-bold">Personal Information</h1>
            <p className="text-sm text-muted-foreground">Update your profile details</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Profile Picture */}
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20">
              <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                {formData.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="font-semibold mb-2">Profile Picture</h3>
              <Button variant="outline" size="sm">
                <Camera className="h-4 w-4 mr-2" />
                Change Photo
              </Button>
            </div>
          </div>
        </Card>

        {/* Personal Details */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <User className="h-5 w-5" />
            Personal Details
          </h3>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter your full name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Enter your email"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="traderLevel">Trading Level</Label>
              <Select
                value={formData.traderLevel}
                onValueChange={(value) => setFormData({ ...formData, traderLevel: value as any })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select your trading level" />
                </SelectTrigger>
                <SelectContent>
                  {traderLevels.map((level) => (
                    <SelectItem key={level.value} value={level.value}>
                      {level.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Trading Statistics */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Trading Statistics</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <p className="text-2xl font-bold text-primary">{state.user.totalTrades}</p>
              <p className="text-sm text-muted-foreground">Total Trades</p>
            </div>
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <p className="text-2xl font-bold text-profit">{state.user.winRate}%</p>
              <p className="text-sm text-muted-foreground">Win Rate</p>
            </div>
          </div>
        </Card>

        {/* Save Button */}
        <Button onClick={handleSave} className="w-full" size="lg">
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </Button>
      </div>
    </div>
  );
}
