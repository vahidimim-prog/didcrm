import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { StoreProvider, useStore } from "@/lib/store";
import NotFound from "@/pages/not-found";
import Login from "@/pages/login";
import AdminDashboard from "@/pages/admin/dashboard";
import AdminEmployees from "@/pages/admin/employees";
import AdminProjects from "@/pages/admin/projects";
import AdminFinance from "@/pages/admin/finance";
import AdminTasks from "@/pages/admin/tasks";
import EmployeeDashboard from "@/pages/employee/dashboard";
import Settings from "@/pages/settings";
import { AppLayout } from "@/components/layout/AppLayout";

function ProtectedAdminRoute({ component: Component }: { component: React.ComponentType }) {
  const { user } = useStore();
  if (!user) return <Redirect to="/login" />;
  if (user.role !== 'admin') return <Redirect to="/employee" />;
  return (
    <AppLayout>
      <Component />
    </AppLayout>
  );
}

function ProtectedEmployeeRoute({ component: Component }: { component: React.ComponentType }) {
  const { user } = useStore();
  if (!user) return <Redirect to="/login" />;
  return (
    <AppLayout>
      <Component />
    </AppLayout>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/login" component={Login} />
      
      {/* Admin Routes */}
      <Route path="/admin">
        <ProtectedAdminRoute component={AdminDashboard} />
      </Route>
      <Route path="/admin/dashboard">
        <ProtectedAdminRoute component={AdminDashboard} />
      </Route>
      <Route path="/admin/employees">
        <ProtectedAdminRoute component={AdminEmployees} />
      </Route>
      <Route path="/admin/projects">
        <ProtectedAdminRoute component={AdminProjects} />
      </Route>
      <Route path="/admin/finance">
        <ProtectedAdminRoute component={AdminFinance} />
      </Route>
      <Route path="/admin/tasks">
        <ProtectedAdminRoute component={AdminTasks} />
      </Route>
      
      {/* Employee Routes */}
      <Route path="/employee">
        <ProtectedEmployeeRoute component={EmployeeDashboard} />
      </Route>
      <Route path="/employee/dashboard">
        <ProtectedEmployeeRoute component={EmployeeDashboard} />
      </Route>
      <Route path="/employee/tasks">
        <ProtectedEmployeeRoute component={EmployeeDashboard} />
      </Route>
      <Route path="/employee/projects">
        <ProtectedEmployeeRoute component={EmployeeDashboard} />
      </Route>

      {/* Settings Route */}
      <Route path="/settings">
        <ProtectedEmployeeRoute component={Settings} />
      </Route>

      {/* Default Redirect */}
      <Route path="/">
        {() => <Redirect to="/login" />}
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <StoreProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </StoreProvider>
    </QueryClientProvider>
  );
}

export default App;
