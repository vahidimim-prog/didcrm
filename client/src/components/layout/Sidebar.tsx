import { Link, useLocation } from "wouter";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  CheckSquare, 
  PieChart, 
  LogOut
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export function Sidebar({ onClose }: { onClose?: () => void }) {
  const { user, logout } = useStore();
  const [location] = useLocation();

  if (!user) return null;

  const adminLinks = [
    { href: "/admin", icon: LayoutDashboard, label: "داشبورد" },
    { href: "/admin/projects", icon: Briefcase, label: "پروژه‌ها" },
    { href: "/admin/tasks", icon: CheckSquare, label: "وظایف" },
    { href: "/admin/employees", icon: Users, label: "کارمندان" },
    { href: "/admin/finance", icon: PieChart, label: "مالی" },
  ];

  const employeeLinks = [
    { href: "/employee", icon: LayoutDashboard, label: "داشبورد" },
    { href: "/employee/projects", icon: Briefcase, label: "پروژه‌های من" },
    { href: "/employee/tasks", icon: CheckSquare, label: "وظایف من" },
  ];

  const links = user.role === 'admin' ? adminLinks : employeeLinks;

  const handleNavClick = () => {
    onClose?.();
  };

  return (
    <div className="h-full w-full bg-sidebar border-l border-white/5 flex flex-col">
      {/* Header - Mobile Only */}
      <div className="md:hidden h-16 flex items-center px-6 border-b border-white/5">
        <div className="w-8 h-8 bg-primary rounded-lg transform rotate-45" />
        <span className="font-bold text-xl tracking-tight text-sidebar-primary-foreground ml-2">Did Studio</span>
      </div>

      {/* User Profile */}
      <div className="p-6 pb-2">
        <div className="flex items-center gap-3 mb-6 p-3 bg-white/5 rounded-xl border border-white/5">
          <Avatar className="h-10 w-10 border border-primary/20 flex-shrink-0">
            <AvatarImage src={user.avatar} />
            <AvatarFallback className="bg-primary text-background font-bold">{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col overflow-hidden min-w-0">
            <span className="text-sm font-semibold truncate text-white">{user.name}</span>
            <span className="text-xs text-slate-400 truncate">{user.position}</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        {links.map((link) => {
          const isActive = location === link.href;
          return (
            <Link key={link.href} href={link.href}>
              <div 
                onClick={handleNavClick}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer group",
                  isActive 
                    ? "bg-primary text-background shadow-[0_0_20px_rgba(var(--primary),0.3)]" 
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                )}>
                <link.icon className={cn("h-5 w-5 flex-shrink-0", isActive ? "text-background" : "text-slate-500 group-hover:text-primary")} />
                <span className="truncate">{link.label}</span>
                {isActive && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-background flex-shrink-0" />
                )}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Footer Actions */}
      <div className="p-4 border-t border-white/5">
        <Button 
          variant="ghost" 
          className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10 gap-3 text-sm"
          onClick={() => {
            logout();
            onClose?.();
          }}
        >
           <LogOut className="h-4 w-4 flex-shrink-0" /> 
           <span className="truncate">خروج</span>
        </Button>
      </div>
    </div>
  );
}
