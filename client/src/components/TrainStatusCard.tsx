import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Train, Wrench, AlertTriangle, CheckCircle, Clock } from "lucide-react";

interface TrainStatusCardProps {
  trainNumber: string;
  status: "operational" | "maintenance" | "withdrawn";
  clearanceStatus: "pending" | "cleared" | "expired";
  mileage: number;
  location: string;
  maintenanceDue: string;
  onAssignShift: () => void;
  isAssigned?: boolean;
  onStatusChange?: (status: string) => void;
  onClearanceChange?: (clearanceStatus: string) => void;
  onViewDetails?: () => void;
}

export default function TrainStatusCard({
  trainNumber,
  status,
  clearanceStatus,
  mileage,
  location,
  maintenanceDue,
  onAssignShift,
  isAssigned = false,
  onStatusChange,
  onClearanceChange,
  onViewDetails,
}: TrainStatusCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "operational": return "bg-chart-2";
      case "maintenance": return "bg-chart-3";
      case "withdrawn": return "bg-destructive";
      default: return "bg-muted";
    }
  };

  const getClearanceIcon = (clearanceStatus: string) => {
    switch (clearanceStatus) {
      case "cleared": return <CheckCircle className="w-4 h-4 text-chart-2" />;
      case "pending": return <Clock className="w-4 h-4 text-chart-3" />;
      case "expired": return <AlertTriangle className="w-4 h-4 text-destructive" />;
      default: return <Clock className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const mileageProgress = Math.min((mileage / 50000) * 100, 100);

  return (
    <Card className="hover-elevate" data-testid={`card-train-${trainNumber}`}>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <div className="flex items-center gap-2">
          <Train className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-lg" data-testid={`text-train-number-${trainNumber}`}>
            {trainNumber}
          </h3>
        </div>
        <Badge 
          className={`${getStatusColor(status)} text-white`}
          data-testid={`badge-status-${trainNumber}`}
        >
          {status}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Clearance</span>
          <div className="flex items-center gap-2">
            {getClearanceIcon(clearanceStatus)}
            <span className="text-sm font-medium capitalize" data-testid={`text-clearance-${trainNumber}`}>
              {clearanceStatus}
            </span>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Mileage</span>
            <span className="font-mono" data-testid={`text-mileage-${trainNumber}`}>
              {mileage.toLocaleString()} km
            </span>
          </div>
          <Progress value={mileageProgress} className="h-2" />
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Location</span>
          <span className="font-medium" data-testid={`text-location-${trainNumber}`}>
            {location}
          </span>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <Wrench className="w-4 h-4 text-muted-foreground" />
          <span className="text-muted-foreground">Next maintenance:</span>
          <span className="font-medium" data-testid={`text-maintenance-${trainNumber}`}>
            {maintenanceDue}
          </span>
        </div>

        <div className="pt-2 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="outline"
              size="sm" 
              onClick={() => {
                if (onStatusChange) {
                  const newStatus = status === 'operational' ? 'maintenance' : 'operational';
                  onStatusChange(newStatus);
                }
              }}
              data-testid={`button-status-${trainNumber}`}
            >
              {status === 'operational' ? 'To Maintenance' : 'To Operational'}
            </Button>
            <Button 
              variant="outline"
              size="sm" 
              onClick={() => {
                if (onClearanceChange) {
                  const newClearanceStatus = clearanceStatus === 'cleared' ? 'pending' : 'cleared';
                  onClearanceChange(newClearanceStatus);
                }
              }}
              data-testid={`button-clearance-${trainNumber}`}
            >
              {clearanceStatus === 'cleared' ? 'Revoke' : 'Clear'}
            </Button>
          </div>
          <Button 
            variant={isAssigned ? "outline" : "default"}
            size="sm" 
            onClick={onAssignShift}
            data-testid={`button-assign-${trainNumber}`}
            className="w-full"
            disabled={isAssigned}
          >
            {isAssigned ? "Assigned" : "Assign Shift"}
          </Button>
          {onViewDetails && (
            <Button 
              variant="ghost"
              size="sm" 
              onClick={onViewDetails}
              data-testid={`button-details-${trainNumber}`}
              className="w-full"
            >
              View Details
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}