import { useStore } from "@/lib/store";
import { Bell, Settings } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";

export function NotificationCenter() {
  const { notifications, markNotificationAsRead } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  const getNotificationColor = (type: string) => {
    switch(type) {
      case 'success': return 'bg-emerald-500/10 border-l-4 border-emerald-500';
      case 'error': return 'bg-rose-500/10 border-l-4 border-rose-500';
      case 'warning': return 'bg-amber-500/10 border-l-4 border-amber-500';
      default: return 'bg-primary/10 border-l-4 border-primary';
    }
  };

  const getNotificationIcon = (type: string) => {
    switch(type) {
      case 'success': return '✓';
      case 'error': return '✕';
      case 'warning': return '⚠';
      default: return 'ℹ';
    }
  };

  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="icon"
        className="relative text-slate-400 hover:text-white transition-colors"
        onClick={() => setIsOpen(!isOpen)}
        data-testid="button-notifications"
      >
        <Bell className="h-5 w-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-xs font-bold rounded-full flex items-center justify-center animate-pulse">
            {unreadCount}
          </span>
        )}
      </Button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <Card className="absolute top-14 -right-64 sm:right-0 w-80 sm:w-96 glass-panel border-white/10 bg-card/95 z-50 max-h-96 overflow-hidden flex flex-col shadow-2xl">
            {/* Header */}
            <div className="p-4 border-b border-white/5 flex items-center justify-between flex-shrink-0">
              <div>
                <h3 className="font-bold text-white">اطلاعیات</h3>
                <p className="text-xs text-slate-500 mt-0.5">{unreadCount} خوانده نشده</p>
              </div>
              <Link href="/settings">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-slate-400 hover:text-white h-8 w-8"
                  data-testid="button-notification-settings"
                >
                  <Settings className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            {/* Notifications List */}
            <div className="overflow-y-auto flex-1">
              {notifications.length === 0 ? (
                <div className="p-8 text-center">
                  <Bell className="h-8 w-8 text-slate-500 mx-auto mb-3 opacity-50" />
                  <p className="text-slate-400 text-sm">هیچ اطلاعیه‌ای ندارید</p>
                </div>
              ) : (
                <div className="divide-y divide-white/5">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`p-4 hover:bg-white/5 transition-colors cursor-pointer group ${getNotificationColor(notif.type)}`}
                      onClick={() => markNotificationAsRead(notif.id)}
                      data-testid={`notification-item-${notif.id}`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2">
                            <span className={`text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center text-white text-[10px] flex-shrink-0 ${
                              notif.type === 'success' ? 'bg-emerald-500' :
                              notif.type === 'error' ? 'bg-rose-500' :
                              notif.type === 'warning' ? 'bg-amber-500' :
                              'bg-primary'
                            }`}>
                              {getNotificationIcon(notif.type)}
                            </span>
                            <p className="font-semibold text-white text-sm line-clamp-1">{notif.title}</p>
                          </div>
                          <p className="text-xs text-slate-400 line-clamp-2 mb-2">
                            {notif.message}
                          </p>
                          <p className="text-xs text-slate-600">
                            {new Date(notif.createdAt).toLocaleTimeString("fa-IR", { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </p>
                        </div>
                        {!notif.read && (
                          <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-1.5 animate-pulse" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {notifications.length > 0 && (
              <div className="p-3 border-t border-white/5 flex-shrink-0">
                <Button 
                  variant="outline" 
                  className="w-full border-white/10 text-white hover:bg-white/5 text-xs"
                  onClick={() => setIsOpen(false)}
                  data-testid="button-close-notifications"
                >
                  بستن
                </Button>
              </div>
            )}
          </Card>
        </>
      )}
    </div>
  );
}
