import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

// Pages
import Dashboard from "./pages/Dashboard";
import Timetable from "./pages/Timetable";
import Attendance from "./pages/Attendance";
import Homework from "./pages/Homework";
import Results from "./pages/Results";
import Fees from "./pages/Fees";
import Profile from "./pages/Profile";
import Leave from "./pages/Leave";
import LiveClass from "./pages/LiveClass";
import Notifications from "./pages/Notifications";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    }
  }
});

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/timetable" component={Timetable} />
      <Route path="/attendance" component={Attendance} />
      <Route path="/homework" component={Homework} />
      <Route path="/results" component={Results} />
      <Route path="/fees" component={Fees} />
      <Route path="/profile" component={Profile} />
      <Route path="/leave" component={Leave} />
      <Route path="/live-class" component={LiveClass} />
      <Route path="/notifications" component={Notifications} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
