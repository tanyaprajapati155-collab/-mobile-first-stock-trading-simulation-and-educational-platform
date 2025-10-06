import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface AuthGuardProps {
  children: React.ReactNode;
}

const AuthGuard = ({ children }: AuthGuardProps) => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is authenticated (you can implement your own logic here)
    const checkAuth = () => {
      // For now, we'll check localStorage for a simple auth token
      const token = localStorage.getItem("authToken");
      const hasCompletedOnboarding = localStorage.getItem("onboardingCompleted");
      
      if (!token) {
        // User not authenticated, redirect to login
        navigate("/auth/login");
        return;
      }
      
      if (!hasCompletedOnboarding) {
        // User authenticated but hasn't completed onboarding
        navigate("/onboarding/welcome");
        return;
      }
      
      // User is authenticated and has completed onboarding
      setIsAuthenticated(true);
      setIsLoading(false);
    };

    checkAuth();
  }, [navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-background-secondary flex items-center justify-center">
        <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-light rounded-2xl flex items-center justify-center animate-pulse">
          <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        </div>
      </div>
    );
  }

  return isAuthenticated ? <>{children}</> : null;
};

export default AuthGuard;
