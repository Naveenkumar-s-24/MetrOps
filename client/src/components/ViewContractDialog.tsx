import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Calendar, DollarSign, Train, Clock } from "lucide-react";

interface AdvertisementContract {
  id: string;
  companyName: string;
  contractAmount: number;
  trainCount: number;
  duration: number;
  startDate: string;
  endDate: string;
  status: "active" | "completed" | "cancelled";
  trainsAssigned: string[];
  daysRemaining: number;
  progressPercentage: number;
}

interface ViewContractDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  contract: AdvertisementContract | null;
}

export default function ViewContractDialog({
  open,
  onOpenChange,
  contract,
}: ViewContractDialogProps) {
  if (!contract) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-chart-2";
      case "completed": return "bg-muted";
      case "cancelled": return "bg-destructive";
      default: return "bg-muted";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <DollarSign className="w-5 h-5" />
            Contract Details - {contract.companyName}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <Badge className={`${getStatusColor(contract.status)} text-white`}>
              {contract.status.toUpperCase()}
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <DollarSign className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Contract Amount</p>
                  <p className="text-xl font-semibold">₹{(contract.contractAmount / 100000).toFixed(1)}L</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Train className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Train Assignment</p>
                  <p className="text-lg font-medium">{contract.trainsAssigned.length}/{contract.trainCount} trains</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Duration</p>
                  <p className="text-lg font-medium">{contract.duration} days</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Start Date</p>
                  <p className="text-lg font-medium">{new Date(contract.startDate).toLocaleDateString()}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">End Date</p>
                  <p className="text-lg font-medium">{new Date(contract.endDate).toLocaleDateString()}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Days Remaining</p>
                  <p className="text-lg font-medium">{contract.daysRemaining} days</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Progress</p>
            <div className="w-full bg-muted rounded-full h-3">
              <div 
                className="bg-primary h-3 rounded-full transition-all duration-300" 
                style={{ width: `${contract.progressPercentage}%` }}
              />
            </div>
            <p className="text-right text-sm font-medium">{contract.progressPercentage}%</p>
          </div>

          {contract.trainsAssigned.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Assigned Trains</p>
              <div className="flex flex-wrap gap-2">
                {contract.trainsAssigned.map((trainId) => (
                  <Badge key={trainId} variant="outline">
                    {trainId}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}