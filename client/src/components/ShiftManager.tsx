import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Clock, User, Calendar, MoreHorizontal } from "lucide-react";

interface ShiftAssignment {
  id: string;
  trainNumber: string;
  operatorName: string;
  operatorId: string;
  shiftType: "morning" | "afternoon" | "evening" | "night";
  startTime: string;
  endTime: string;
  status: "scheduled" | "active" | "completed" | "cancelled";
  workload: number; // percentage of optimal workload
}

interface ShiftManagerProps {
  shifts: ShiftAssignment[];
  onViewShiftDetails: (shiftId: string) => void;
  onManageShift?: (shiftId: string) => void;
}

export default function ShiftManager({ 
  shifts, 
  onViewShiftDetails,
  onManageShift
}: ShiftManagerProps) {
  const getShiftTypeColor = (shiftType: string) => {
    switch (shiftType) {
      case "morning": return "bg-chart-3";
      case "afternoon": return "bg-chart-1";
      case "evening": return "bg-chart-4";
      case "night": return "bg-chart-5";
      default: return "bg-muted";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-chart-2";
      case "scheduled": return "bg-primary";
      case "completed": return "bg-muted";
      case "cancelled": return "bg-destructive";
      default: return "bg-muted";
    }
  };

  const getWorkloadColor = (workload: number) => {
    if (workload > 110) return "text-destructive";
    if (workload < 80) return "text-chart-3";
    return "text-chart-2";
  };

  const averageWorkload = shifts.reduce((sum, shift) => sum + shift.workload, 0) / shifts.length || 0;

  return (
    <Card data-testid="card-shift-manager">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">Shift Management</h3>
          <Badge variant="outline" data-testid="badge-average-workload">
            Avg Load: {averageWorkload.toFixed(0)}%
          </Badge>
        </div>
        <div className="flex gap-2">


        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-72">
          <div className="space-y-3">
            {shifts.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground" data-testid="text-no-shifts">
                No shifts assigned
              </div>
            ) : (
              shifts.map((shift) => (
                <div
                  key={shift.id}
                  className="p-3 rounded-lg border hover-elevate"
                  data-testid={`shift-item-${shift.id}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3 flex-1">
                      <Avatar>
                        <AvatarFallback>
                          {shift.operatorName.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium text-sm" data-testid={`text-operator-${shift.id}`}>
                            {shift.operatorName}
                          </h4>
                          <Badge 
                            className={`${getShiftTypeColor(shift.shiftType)} text-white text-xs`}
                            data-testid={`badge-shift-type-${shift.id}`}
                          >
                            {shift.shiftType}
                          </Badge>
                          <Badge 
                            className={`${getStatusColor(shift.status)} text-white text-xs`}
                            data-testid={`badge-shift-status-${shift.id}`}
                          >
                            {shift.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span data-testid={`text-train-${shift.id}`}>
                            Train: {shift.trainNumber}
                          </span>
                          <span data-testid={`text-time-${shift.id}`}>
                            {shift.startTime} - {shift.endTime}
                          </span>
                          <span 
                            className={`font-medium ${getWorkloadColor(shift.workload)}`}
                            data-testid={`text-workload-${shift.id}`}
                          >
                            Load: {shift.workload}%
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onManageShift && onManageShift(shift._id || shift.id)}
                        data-testid={`button-manage-${shift.id}`}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onViewShiftDetails(shift._id || shift.id)}
                        data-testid={`button-shift-details-${shift.id}`}
                      >
                        <MoreHorizontal className="w-4 h-4" />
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