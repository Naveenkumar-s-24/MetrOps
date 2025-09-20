import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ShiftProvider } from "@/contexts/ShiftContext";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";

// Import pages
import Dashboard from "@/pages/Dashboard";
import TrainStatus from "@/pages/TrainStatus";
import JobCards from "@/pages/JobCards";
import Shifts from "@/pages/Shifts";
import Advertisements from "@/pages/Advertisements";
import Simulator from "@/pages/Simulator";
import Alerts from "@/pages/Alerts";
import AIAssistant from "@/pages/AIAssistant";
import Settings from "@/pages/Settings";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/trains" component={TrainStatus} />
      <Route path="/job-cards" component={JobCards} />
      <Route path="/shifts" component={Shifts} />
      <Route path="/advertisements" component={Advertisements} />
      <Route path="/simulator" component={Simulator} />
      <Route path="/alerts" component={Alerts} />
      <Route path="/ai-assistant" component={AIAssistant} />
      <Route path="/settings" component={Settings} />
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  // Custom sidebar width for enterprise application
  const style = {
    "--sidebar-width": "20rem",       // 320px for better navigation
    "--sidebar-width-icon": "4rem",   // default icon width
  };

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="metrops-theme">
        <ShiftProvider>
          <TooltipProvider>
          <SidebarProvider style={style as React.CSSProperties}>
            <div className="flex h-screen w-full">
              <AppSidebar />
              <div className="flex flex-col flex-1">
                <header className="flex items-center justify-between p-4 border-b bg-background">
                  <div className="flex items-center gap-3">
                    <SidebarTrigger data-testid="button-sidebar-toggle" />
                    <div className="flex items-center gap-2">
                      <div className="w-40 h-40 rounded-md flex items-center justify-center mt-1">
                        <img src="/logo.png" alt="MetrOps Logo" className="w-40 h-40 object-contain" />
                      </div>
                      <div className="hidden md:block">
                        <h1 className="font-bold text-lg text-primary">MetrOps</h1>
                        <p className="text-xs text-muted-foreground">KMRL Operations Platform</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="hidden md:block text-right">
                      <div className="text-sm font-medium">KMRL Operations</div>
                      <div className="text-xs text-muted-foreground">
                        {new Date().toLocaleDateString('en-IN')} • {new Date().toLocaleTimeString('en-IN', { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </div>
                    </div>
                    <ThemeToggle />
                  </div>
                </header>
                <main className="flex-1 overflow-auto bg-background">
                  <Router />
                </main>
              </div>
            </div>
          </SidebarProvider>
            <Toaster />
          </TooltipProvider>
        </ShiftProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}