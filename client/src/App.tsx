import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/use-auth";
import NotFound from "@/pages/not-found";

import Landing from "@/pages/Landing";
import Home from "@/pages/Home";
import BookingFlow from "@/pages/BookingFlow";
import ActiveBooking from "@/pages/ActiveBooking";
import Admin from "@/pages/Admin";

// Protected Route Component
function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Redirect to="/welcome" />;
  }

  return <Component />;
}

function Router() {
  return (
    <Switch>
      <Route path="/welcome" component={Landing} />
      <Route path="/" component={() => <ProtectedRoute component={Home} />} />
      <Route path="/book" component={() => <ProtectedRoute component={BookingFlow} />} />
      <Route path="/tracking/:id" component={() => <ProtectedRoute component={ActiveBooking} />} />
      <Route path="/admin" component={() => <ProtectedRoute component={Admin} />} />
      {/* Profile alias to Home for now */}
      <Route path="/profile" component={() => <ProtectedRoute component={Home} />} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
