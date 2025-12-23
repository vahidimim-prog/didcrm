import { ReactNode, useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useStore } from "@/lib/store";
import { Sidebar } from "./Sidebar";
import { NotificationCenter } from "./NotificationCenter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AppLayout({ children }: { children: ReactNode }) {
  const { user } = useStore();
  const [, setLocation] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!user) {
      setLocation("/login");
    }
  }, [user, setLocation]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-sidebar border-b border-white/5 flex items-center justify-between px-4 md:px-8 z-40 backdrop-blur-md">
        {/* Left: Menu Toggle */}
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="md:hidden text-white"
        >
          {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
        
        {/* Center: Logo (Desktop Only) */}
        <div className="hidden md:flex items-center gap-2 absolute left-1/2 -translate-x-1/2">
          <div className="w-8 h-8 bg-primary rounded-lg transform rotate-45" />
          <span className="font-bold text-lg tracking-tight text-sidebar-primary-foreground">Did Studio</span>
        </div>

        {/* Right: Logo (Mobile) + Notifications */}
        <div className="flex items-center gap-4">
          <div className="md:hidden flex items-center gap-2">
            <div className="w-6 h-6 bg-primary rounded-lg transform rotate-45" />
            <span className="font-bold text-sm text-sidebar-primary-foreground">Did</span>
          </div>
          <NotificationCenter />
        </div>
      </header>

      {/* Container for Sidebar + Content */}
      <div className="flex pt-16">
        {/* Sidebar - Mobile Drawer */}
        {sidebarOpen && (
          <>
            <div 
              className="fixed inset-0 bg-black/50 md:hidden z-40 top-16"
              onClick={() => setSidebarOpen(false)}
            />
            <div className="fixed top-16 left-0 h-[calc(100vh-4rem)] w-64 bg-sidebar border-r border-white/5 flex flex-col z-50">
              <Sidebar onClose={() => setSidebarOpen(false)} />
            </div>
          </>
        )}

        {/* Sidebar - Desktop Fixed */}
        <div className="hidden md:flex md:flex-col md:w-64 md:h-[calc(100vh-4rem)] md:bg-sidebar md:border-r md:border-white/5 md:flex-shrink-0">
          <Sidebar onClose={() => setSidebarOpen(false)} />
        </div>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-4 md:p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
