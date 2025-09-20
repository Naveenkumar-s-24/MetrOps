import { useState } from 'react';
import AlertCenter from '../AlertCenter';

export default function AlertCenterExample() {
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

  return (
    <div className="p-4">
      <AlertCenter
        alerts={alerts}
        onMarkAsRead={handleMarkAsRead}
        onDismiss={handleDismiss}
      />
    </div>
  );
}