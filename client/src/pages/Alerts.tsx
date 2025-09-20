import { useState } from 'react';
import AlertCenter from '@/components/AlertCenter';
import AIAlertSystem from '@/components/AIAlertSystem';
import AISmartNotifications from '@/components/AISmartNotifications';
import AIPerformanceAnalytics from '@/components/AIPerformanceAnalytics';

export default function Alerts() {
  // //todo: remove mock functionality - Mock data for prototype
  const [alerts, setAlerts] = useState([
    {
      id: "1",
      type: "clearance" as const,
      severity: "critical" as const,
      title: "Clearance Expired",
      message: "Train T003 clearance expired 2 hours ago. Immediate action required.",
      trainId: "T003",
      timestamp: "2 hrs ago",
      isRead: false,
    },
    {
      id: "2",
      type: "maintenance" as const,
      severity: "warning" as const,
      title: "Maintenance Due",
      message: "Train T005 maintenance scheduled for tomorrow morning.",
      trainId: "T005",
      timestamp: "1 hr ago",
      isRead: false,
    },
    {
      id: "3",
      type: "contract" as const,
      severity: "info" as const,
      title: "Advertisement Contract",
      message: "Nippon Paints contract expires in 5 days.",
      timestamp: "30 min ago",
      isRead: true,
    },
    {
      id: "4",
      type: "manpower" as const,
      severity: "warning" as const,
      title: "Staff Overtime Alert",
      message: "Operator OP003 has exceeded optimal workload by 20%.",
      timestamp: "45 min ago",
      isRead: false,
    },
    {
      id: "5",
      type: "clearance" as const,
      severity: "warning" as const,
      title: "Clearance Expiring Soon",
      message: "Train T007 clearance expires in 6 hours.",
      trainId: "T007",
      timestamp: "15 min ago",
      isRead: false,
    },
    {
      id: "6",
      type: "maintenance" as const,
      severity: "critical" as const,
      title: "Emergency Maintenance Required",
      message: "Train T002 brake system showing anomalies. Immediate inspection required.",
      trainId: "T002",
      timestamp: "5 min ago",
      isRead: false,
    },
    {
      id: "7",
      type: "contract" as const,
      severity: "warning" as const,
      title: "Contract Conflict",
      message: "Asian Paints requesting additional 5 trains but only 3 available.",
      timestamp: "1 hr ago",
      isRead: false,
    },
    {
      id: "8",
      type: "manpower" as const,
      severity: "info" as const,
      title: "Shift Optimization Complete",
      message: "Automated shift balancing completed. Workload distribution improved by 15%.",
      timestamp: "2 hrs ago",
      isRead: true,
    },
  ]);

  const handleMarkAsRead = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, isRead: true } : alert
    ));
    console.log(`Marked alert ${alertId} as read`);
  };

  const handleDismiss = (alertId: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId));
    console.log(`Dismissed alert ${alertId}`);
  };

  const handleMarkAllAsRead = () => {
    setAlerts(prev => prev.map(alert => ({ ...alert, isRead: true })));
    console.log('Marked all alerts as read');
  };

  const handleClearAll = () => {
    setAlerts([]);
    console.log('Cleared all alerts');
  };

  const unreadCount = alerts.filter(alert => !alert.isRead).length;
  const criticalCount = alerts.filter(alert => alert.severity === 'critical' && !alert.isRead).length;

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold" data-testid="page-title">
            System Alerts
          </h1>
          <p className="text-muted-foreground">
            Monitor critical notifications and system-wide operational alerts
          </p>
        </div>
        <div className="flex gap-2">
          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllAsRead}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover-elevate"
              data-testid="button-mark-all-read"
            >
              Mark All Read
            </button>
          )}
          <button
            onClick={handleClearAll}
            className="px-4 py-2 bg-destructive text-destructive-foreground rounded-md hover-elevate"
            data-testid="button-clear-all"
          >
            Clear All
          </button>
        </div>
      </div>

      {/* Alert Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="text-center p-4 bg-muted/20 rounded-lg">
          <div className="text-2xl font-bold text-primary" data-testid="text-total-alerts">
            {alerts.length}
          </div>
          <div className="text-sm text-muted-foreground">Total Alerts</div>
        </div>
        <div className="text-center p-4 bg-muted/20 rounded-lg">
          <div className="text-2xl font-bold text-chart-3" data-testid="text-unread-alerts">
            {unreadCount}
          </div>
          <div className="text-sm text-muted-foreground">Unread</div>
        </div>
        <div className="text-center p-4 bg-muted/20 rounded-lg">
          <div className="text-2xl font-bold text-destructive" data-testid="text-critical-alerts">
            {criticalCount}
          </div>
          <div className="text-sm text-muted-foreground">Critical</div>
        </div>
        <div className="text-center p-4 bg-muted/20 rounded-lg">
          <div className="text-2xl font-bold text-chart-2" data-testid="text-read-alerts">
            {alerts.length - unreadCount}
          </div>
          <div className="text-sm text-muted-foreground">Resolved</div>
        </div>
      </div>

      {/* AI-Enhanced Alert System */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          <div>
            <h2 className="text-xl font-semibold mb-4">AI-Powered Alerts</h2>
            <AIAlertSystem />
          </div>
          
          <div>
            <h2 className="text-xl font-semibold mb-4">System Alerts</h2>
            <AlertCenter
              alerts={alerts}
              onMarkAsRead={handleMarkAsRead}
              onDismiss={handleDismiss}
            />
          </div>
        </div>
        
        <div className="xl:col-span-1 space-y-6">
          <AISmartNotifications />
          <AIPerformanceAnalytics />
        </div>
      </div>

      {alerts.length === 0 && (
        <div className="text-center py-12">
          <div className="text-muted-foreground text-lg" data-testid="text-no-alerts">
            No active alerts. System operating normally.
          </div>
        </div>
      )}
    </div>
  );
}