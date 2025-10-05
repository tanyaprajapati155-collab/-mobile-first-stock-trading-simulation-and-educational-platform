import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MobileLayout } from "./components/Layout/MobileLayout";
import { TradingProvider } from "./contexts/TradingContext";
import { UserProvider } from "./contexts/UserContext";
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
            <MobileLayout>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/markets" element={<Markets />} />
                <Route path="/trade" element={<Trade />} />
                <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/profile" element={<Profile />} />
                {/* Profile sub-routes */}
                <Route path="/profile/personal-information" element={<PersonalInformation />} />
                <Route path="/profile/security-privacy" element={<SecurityPrivacy />} />
                <Route path="/profile/notifications" element={<Notifications />} />
                <Route path="/profile/app-settings" element={<AppSettings />} />
                <Route path="/profile/trading-courses" element={<TradingCourses />} />
                <Route path="/profile/achievements" element={<Achievements />} />
                <Route path="/profile/help-center" element={<HelpCenter />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </MobileLayout>
          </BrowserRouter>
        </TooltipProvider>
      </TradingProvider>
    </UserProvider>
  </QueryClientProvider>
);

export default App;
