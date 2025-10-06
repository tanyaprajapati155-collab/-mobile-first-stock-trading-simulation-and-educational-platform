import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MobileLayout } from "./components/Layout/MobileLayout";
import AuthGuard from "./components/AuthGuard";
import { TradingProvider } from "./contexts/TradingContext";
import { UserProvider } from "./contexts/UserContext";
// Authentication screens
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import SecuritySetup from "./pages/auth/SecuritySetup";

// Onboarding screens
import Welcome from "./pages/onboarding/Welcome";
import Goals from "./pages/onboarding/Goals";
import Experience from "./pages/onboarding/Experience";
import PortfolioSetup from "./pages/onboarding/PortfolioSetup";
import Tutorial from "./pages/onboarding/Tutorial";

// Main app screens
import Dashboard from "./pages/Dashboard";
import Markets from "./pages/Markets";
import Trade from "./pages/Trade";
import Portfolio from "./pages/Portfolio";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

// Profile sub-pages
import PersonalInformation from "./pages/profile/PersonalInformation";
import SecurityPrivacy from "./pages/profile/SecurityPrivacy";
import Notifications from "./pages/profile/Notifications";
import AppSettings from "./pages/profile/AppSettings";
import TradingCourses from "./pages/profile/TradingCourses";
import Achievements from "./pages/profile/Achievements";
import HelpCenter from "./pages/profile/HelpCenter";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <UserProvider>
      <TradingProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              {/* Authentication Routes */}
              <Route path="/auth/login" element={<Login />} />
              <Route path="/auth/register" element={<Register />} />
              <Route path="/auth/security-setup" element={<SecuritySetup />} />
              
              {/* Onboarding Routes */}
              <Route path="/onboarding/welcome" element={<Welcome />} />
              <Route path="/onboarding/goals" element={<Goals />} />
              <Route path="/onboarding/experience" element={<Experience />} />
              <Route path="/onboarding/portfolio-setup" element={<PortfolioSetup />} />
              <Route path="/onboarding/tutorial" element={<Tutorial />} />
              
              {/* Main App Routes - Protected by AuthGuard and MobileLayout */}
              <Route path="/" element={
                <AuthGuard>
                  <MobileLayout>
                    <Dashboard />
                  </MobileLayout>
                </AuthGuard>
              } />
              <Route path="/markets" element={
                <AuthGuard>
                  <MobileLayout>
                    <Markets />
                  </MobileLayout>
                </AuthGuard>
              } />
              <Route path="/trade" element={
                <AuthGuard>
                  <MobileLayout>
                    <Trade />
                  </MobileLayout>
                </AuthGuard>
              } />
              <Route path="/portfolio" element={
                <AuthGuard>
                  <MobileLayout>
                    <Portfolio />
                  </MobileLayout>
                </AuthGuard>
              } />
              <Route path="/profile" element={
                <AuthGuard>
                  <MobileLayout>
                    <Profile />
                  </MobileLayout>
                </AuthGuard>
              } />
              
              {/* Profile sub-routes */}
              <Route path="/profile/personal-information" element={
                <AuthGuard>
                  <MobileLayout>
                    <PersonalInformation />
                  </MobileLayout>
                </AuthGuard>
              } />
              <Route path="/profile/security-privacy" element={
                <AuthGuard>
                  <MobileLayout>
                    <SecurityPrivacy />
                  </MobileLayout>
                </AuthGuard>
              } />
              <Route path="/profile/notifications" element={
                <AuthGuard>
                  <MobileLayout>
                    <Notifications />
                  </MobileLayout>
                </AuthGuard>
              } />
              <Route path="/profile/app-settings" element={
                <AuthGuard>
                  <MobileLayout>
                    <AppSettings />
                  </MobileLayout>
                </AuthGuard>
              } />
              <Route path="/profile/trading-courses" element={
                <AuthGuard>
                  <MobileLayout>
                    <TradingCourses />
                  </MobileLayout>
                </AuthGuard>
              } />
              <Route path="/profile/achievements" element={
                <AuthGuard>
                  <MobileLayout>
                    <Achievements />
                  </MobileLayout>
                </AuthGuard>
              } />
              <Route path="/profile/help-center" element={
                <AuthGuard>
                  <MobileLayout>
                    <HelpCenter />
                  </MobileLayout>
                </AuthGuard>
              } />
              
              {/* Catch-all route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </TradingProvider>
    </UserProvider>
  </QueryClientProvider>
);

export default App;
