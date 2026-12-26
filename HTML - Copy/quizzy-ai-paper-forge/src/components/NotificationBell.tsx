// Notification Bell component with dark mode support
import { useState, useEffect } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Badge } from '@/components/ui/badge';
import {
  getNotifications,
  markAllRead,
  markRead,
  clearNotifications,
  getUnreadCount,
  type AppNotification,
} from '@/lib/notifications';

export function NotificationBell() {
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [unread, setUnread] = useState(0);
  const [open, setOpen] = useState(false);

  const refresh = () => {
    setNotifications(getNotifications());
    setUnread(getUnreadCount());
  };

  useEffect(() => {
    refresh();
    window.addEventListener('notifications-updated', refresh);
    return () => window.removeEventListener('notifications-updated', refresh);
  }, []);

  const handleOpen = (isOpen: boolean) => {
    setOpen(isOpen);
    // Refresh on open; preserve "New" badges while user reads them
    if (isOpen) {
      refresh();
    }
  };

  const handleMarkAllRead = () => {
    markAllRead();
    refresh();
  };

  const typeColors: Record<string, string> = {
    info: 'bg-blue-50/90 border-blue-200 dark:bg-blue-950/40 dark:border-blue-800/60',
    success: 'bg-emerald-50/90 border-emerald-200 dark:bg-emerald-950/40 dark:border-emerald-800/60',
    warning: 'bg-amber-50/90 border-amber-200 dark:bg-amber-950/40 dark:border-amber-800/60',
    error: 'bg-red-50/90 border-red-200 dark:bg-red-950/40 dark:border-red-800/60',
  };

  return (
    <Popover open={open} onOpenChange={handleOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="relative h-9 w-9 p-0 btn-micro"
          aria-label="Notifications"
        >
          <Bell className={`h-4 w-4 transition-transform ${unread > 0 ? 'animate-pulse' : ''}`} />
          {unread > 0 && (
            <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center font-bold shadow-sm">
              {unread > 9 ? '9+' : unread}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0 glass-surface shadow-xl" align="end">
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm">Notifications</span>
            {unread > 0 && (
              <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                {unread} new
              </Badge>
            )}
          </div>
          {notifications.length > 0 && (
            <div className="flex items-center gap-1">
              {unread > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs h-6 px-2"
                  onClick={handleMarkAllRead}
                  title="Mark all as read"
                >
                  <CheckCheck className="h-3.5 w-3.5" />
                </Button>
              )}
              <Button
                variant="ghost"
                size="sm"
                className="text-xs h-6 px-2 text-muted-foreground hover:text-destructive"
                onClick={() => {
                  clearNotifications();
                  refresh();
                }}
              >
                Clear
              </Button>
            </div>
          )}
        </div>
        <div className="max-h-80 overflow-y-auto">
          {notifications.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground text-sm">
              <Bell className="h-8 w-8 mx-auto mb-2 opacity-30" />
              No notifications yet
            </div>
          ) : (
            notifications.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => {
                  markRead(n.id);
                  refresh();
                }}
                className={`w-full text-left px-4 py-3 border-b last:border-0 text-sm transition-colors hover:brightness-95 dark:hover:brightness-110 ${
                  typeColors[n.type] || 'bg-card'
                } ${!n.read ? 'font-medium' : 'opacity-80'}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-xs text-foreground">{n.title}</p>
                    <p className="text-muted-foreground text-xs mt-0.5">{n.message}</p>
                  </div>
                  {!n.read && (
                    <Badge variant="default" className="text-[10px] shrink-0 px-1.5 py-0">
                      New
                    </Badge>
                  )}
                </div>
                <p className="text-[11px] text-muted-foreground mt-1">
                  {new Date(n.createdAt).toLocaleString()}
                </p>
              </button>
            ))
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
