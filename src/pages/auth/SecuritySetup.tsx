import { useState } from "react";
import { Fingerprint, Smartphone, Shield, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

const SecuritySetup = () => {
  const navigate = useNavigate();
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  const handleEnableBiometric = () => {
    setBiometricEnabled(true);
    console.log("Biometric enabled");
  };

  const handleEnable2FA = () => {
    setTwoFactorEnabled(true);
    console.log("2FA enabled");
  };

  const handleComplete = () => {
    navigate("/onboarding/welcome");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background-secondary flex items-center justify-center p-4">
      <Card className="w-full max-w-md border-border/50">
        <CardHeader className="space-y-1 text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-light rounded-2xl mx-auto mb-4 flex items-center justify-center">
            <Shield className="w-10 h-10 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold">Secure Your Account</CardTitle>
          <CardDescription>Add extra layers of security to protect your trading account</CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Biometric Authentication */}
          <div className="border border-border rounded-lg p-4 space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Fingerprint className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold mb-1">Biometric Authentication</h3>
                <p className="text-sm text-muted-foreground">
                  Use Face ID or fingerprint for quick and secure login
                </p>
              </div>
              {biometricEnabled && (
                <div className="w-6 h-6 rounded-full bg-success flex items-center justify-center flex-shrink-0">
                  <Check className="h-4 w-4 text-white" />
                </div>
              )}
            </div>
            {!biometricEnabled && (
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={handleEnableBiometric}
              >
                Enable Biometric Login
              </Button>
            )}
          </div>

          {/* Two-Factor Authentication */}
          <div className="border border-border rounded-lg p-4 space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Smartphone className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold mb-1">Two-Factor Authentication (2FA)</h3>
                <p className="text-sm text-muted-foreground">
                  Receive a verification code via SMS or authenticator app
                </p>
              </div>
              {twoFactorEnabled && (
                <div className="w-6 h-6 rounded-full bg-success flex items-center justify-center flex-shrink-0">
                  <Check className="h-4 w-4 text-white" />
                </div>
              )}
            </div>
            {!twoFactorEnabled && (
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={handleEnable2FA}
              >
                Enable 2FA
              </Button>
            )}
          </div>

          <div className="bg-muted/50 rounded-lg p-4 space-y-2">
            <h4 className="text-sm font-medium flex items-center gap-2">
              <Shield className="h-4 w-4 text-primary" />
              Why Security Matters
            </h4>
            <ul className="text-xs text-muted-foreground space-y-1 ml-6">
              <li>• Protect your trading portfolio from unauthorized access</li>
              <li>• Prevent fraudulent transactions and account takeovers</li>
              <li>• Meet industry-standard security requirements</li>
            </ul>
          </div>

          <Button
            type="button"
            onClick={handleComplete}
            className="w-full h-12 bg-gradient-to-r from-primary to-primary-light"
          >
            {biometricEnabled || twoFactorEnabled ? "Continue" : "Skip for Now"}
          </Button>

          <p className="text-xs text-center text-muted-foreground">
            You can always enable these security features later in Settings
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default SecuritySetup;
