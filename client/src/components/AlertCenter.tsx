import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AlertTriangle, Info, AlertCircle, X } from "lucide-react";

interface Alert {
  id: string;
  type: "clearance" | "maintenance" | "contract" | "manpower";
  severity: "info" | "warning" | "critical";
  title: string;
  message: string;
  trainId?: string;
  timestamp: string;
  isRead: boolean;
}

interface AlertCenterProps {
  alerts: Alert[];
  onMarkAsRead: (alertId: string) => void;
  onDismiss: (alertId: string) => void;
}

export default function AlertCenter({ alerts, onMarkAsRead, onDismiss }: AlertCenterProps) {
  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "critical": return <AlertTriangle className="w-4 h-4 text-destructive" />;
      case "warning": return <AlertCircle className="w-4 h-4 text-chart-3" />;
      case "info": return <Info className="w-4 h-4 text-primary" />;
      default: return <Info className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical": return "bg-destructive";
      case "warning": return "bg-chart-3";
      case "info": return "bg-primary";
      default: return "bg-muted";
    }
  };

  const unreadCount = alerts.filter(alert => !alert.isRead).length;

  return (
    <Card data-testid="card-alert-center">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">Alert Center</h3>
          {unreadCount > 0 && (
            <Badge variant="destructive" data-testid="badge-unread-count">
              {unreadCount}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-64">
          <div className="space-y-3">
            {alerts.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground" data-testid="text-no-alerts">
                No active alerts
              </div>
            ) : (
              alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-3 rounded-lg border ${
                    alert.isRead ? "bg-muted/20" : "bg-background"
                  } hover-elevate`}
                  data-testid={`alert-item-${alert.id}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2 flex-1">
                      {getSeverityIcon(alert.severity)}
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium text-sm" data-testid={`text-alert-title-${alert.id}`}>
                            {alert.title}
                          </h4>
                          <Badge 
                            className={`${getSeverityColor(alert.severity)} text-white text-xs`}
                            data-testid={`badge-severity-${alert.id}`}
                          >
                            {alert.severity}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground" data-testid={`text-alert-message-${alert.id}`}>
                          {alert.message}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span data-testid={`text-alert-type-${alert.id}`}>
                            {alert.type.charAt(0).toUpperCase() + alert.type.slice(1)}
                          </span>
                          {alert.trainId && (
                            <span data-testid={`text-alert-train-${alert.id}`}>
                              Train: {alert.trainId}
                            </span>
                          )}
                          <span data-testid={`text-alert-time-${alert.id}`}>
                            {alert.timestamp}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      {!alert.isRead && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onMarkAsRead(alert.id)}
                          data-testid={`button-mark-read-${alert.id}`}
                        >
                          Mark Read
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDismiss(alert.id)}
                        data-testid={`button-dismiss-${alert.id}`}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}