import { Switch, Route, Router as WouterRouter, Redirect } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";

// Auth
import Login from "./pages/Login";

// Student pages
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
import NotFound from "@/pages/not-found";

// Admin pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageStudents from "./pages/admin/ManageStudents";
import ManageTeachers from "./pages/admin/ManageTeachers";
import AdminNotifications from "./pages/admin/AdminNotifications";
import AdminSetup from "./pages/admin/AdminSetup";

// Teacher pages
import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import TeacherHomework from "./pages/teacher/TeacherHomework";
import TeacherResults from "./pages/teacher/TeacherResults";
import TeacherTimetable from "./pages/teacher/TeacherTimetable";
import TeacherAttendance from "./pages/teacher/TeacherAttendance";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    }
  }
});

function LoadingSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
        <p className="text-sm text-muted-foreground font-medium">Loading...</p>
      </div>
    </div>
  );
}

function AppRouter() {
  const { currentUser, appUser, loading } = useAuth();

  if (loading) return <LoadingSpinner />;

  if (!currentUser || !appUser) {
    return (
      <Switch>
        <Route path="/setup" component={AdminSetup} />
        <Route path="/" component={Login} />
        <Route>
          <Redirect to="/" />
        </Route>
      </Switch>
    );
  }

  if (appUser.role === "admin") {
    return (
      <Switch>
        <Route path="/" component={AdminDashboard} />
        <Route path="/admin/students" component={ManageStudents} />
        <Route path="/admin/teachers" component={ManageTeachers} />
        <Route path="/admin/notifications" component={AdminNotifications} />
        <Route path="/admin/timetable" component={TeacherTimetable} />
        <Route path="/admin/homework" component={TeacherHomework} />
        <Route path="/admin/results" component={TeacherResults} />
        <Route path="/admin/attendance" component={TeacherAttendance} />
        <Route path="/notifications" component={AdminNotifications} />
        <Route component={NotFound} />
      </Switch>
    );
  }

  if (appUser.role === "teacher") {
    return (
      <Switch>
        <Route path="/" component={TeacherDashboard} />
        <Route path="/teacher/timetable" component={TeacherTimetable} />
        <Route path="/teacher/homework" component={TeacherHomework} />
        <Route path="/teacher/results" component={TeacherResults} />
        <Route path="/teacher/attendance" component={TeacherAttendance} />
        <Route component={NotFound} />
      </Switch>
    );
  }

  // Student role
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
        <AuthProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <AppRouter />
          </WouterRouter>
          <Toaster />
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
