import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Calendar, DollarSign, Train, AlertCircle } from "lucide-react";

interface AdvertisementContract {
  id: string;
  companyName: string;
  contractAmount: number;
  trainCount: number;
  duration: number; // in days
  startDate: string;
  endDate: string;
  status: "active" | "completed" | "cancelled";
  trainsAssigned: string[];
  daysRemaining: number;
  progressPercentage: number;
}

interface AdvertisementTrackerProps {
  contracts: AdvertisementContract[];
  totalTrains: number;
  onCreateContract: () => void;
  onViewContract: (contractId: string) => void;
  onAssignTrains: (contractId: string) => void;
}

export default function AdvertisementTracker({
  contracts,
  totalTrains,
  onCreateContract,
  onViewContract,
  onAssignTrains,
}: AdvertisementTrackerProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-chart-2";
      case "completed": return "bg-muted";
      case "cancelled": return "bg-destructive";
      default: return "bg-muted";
    }
  };

  const totalRevenue = contracts
    .filter(c => c.status === "active" || c.status === "completed")
    .reduce((sum, contract) => sum + contract.contractAmount, 0);

  const activeContracts = contracts.filter(c => c.status === "active").length;
  const assignedTrains = new Set(
    contracts
      .filter(c => c.status === "active")
      .flatMap(c => c.trainsAssigned)
  ).size;

  return (
    <Card data-testid="card-advertisement-tracker">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <div className="flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">Advertisement Contracts</h3>
          <div className="flex gap-2">
            <Badge variant="outline" data-testid="badge-active-contracts">
              Active: {activeContracts}
            </Badge>
            <Badge variant="outline" data-testid="badge-assigned-trains">
              Trains: {assignedTrains}/{totalTrains}
            </Badge>
          </div>
        </div>
        <Button 
          variant="default" 
          size="sm" 
          onClick={onCreateContract}
          data-testid="button-create-contract"
        >
          New Contract
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-3 gap-4 p-3 bg-muted/20 rounded-lg">
          <div className="text-center">
            <div className="text-2xl font-bold text-chart-2" data-testid="text-total-revenue">
              ₹{(totalRevenue / 100000).toFixed(1)}L
            </div>
            <div className="text-sm text-muted-foreground">Total Revenue</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary" data-testid="text-available-trains">
              {totalTrains - assignedTrains}
            </div>
            <div className="text-sm text-muted-foreground">Available Trains</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-chart-3" data-testid="text-utilization">
              {((assignedTrains / totalTrains) * 100).toFixed(0)}%
            </div>
            <div className="text-sm text-muted-foreground">Utilization</div>
          </div>
        </div>

        <ScrollArea className="h-64">
          <div className="space-y-3">
            {contracts.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground" data-testid="text-no-contracts">
                No advertisement contracts
              </div>
            ) : (
              contracts.map((contract) => (
                <div
                  key={contract.id}
                  className="p-4 rounded-lg border hover-elevate"
                  data-testid={`contract-item-${contract.id}`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold" data-testid={`text-company-${contract.id}`}>
                            {contract.companyName}
                          </h4>
                          <Badge 
                            className={`${getStatusColor(contract.status)} text-white text-xs`}
                            data-testid={`badge-contract-status-${contract.id}`}
                          >
                            {contract.status}
                          </Badge>
                          {contract.daysRemaining <= 7 && contract.status === "active" && (
                            <Badge variant="destructive" data-testid={`badge-expiring-${contract.id}`}>
                              <AlertCircle className="w-3 h-3 mr-1" />
                              Expires Soon
                            </Badge>
                          )}
                        </div>

                      </div>
                    </div>



                    <div className="flex gap-2 pt-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onViewContract(contract.id)}
                        data-testid={`button-view-contract-${contract.id}`}
                      >
                        View Details
                      </Button>
                      {contract.trainsAssigned.length < contract.trainCount && contract.status === "active" && (
                        <Button
                          variant="default"
                          size="sm"
                          onClick={() => onAssignTrains(contract.id)}
                          data-testid={`button-assign-trains-${contract.id}`}
                        >
                          Assign Trains
                        </Button>
                      )}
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