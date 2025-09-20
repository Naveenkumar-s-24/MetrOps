import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Train } from "lucide-react";

interface AssignTrainsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  contract: any;
  availableTrains: string[];
  onAssignTrains: (contractId: string, trainIds: string[]) => void;
}

export default function AssignTrainsDialog({
  open,
  onOpenChange,
  contract,
  availableTrains,
  onAssignTrains,
}: AssignTrainsDialogProps) {
  const [selectedTrains, setSelectedTrains] = useState<string[]>([]);

  if (!contract) return null;

  const remainingSlots = contract.trainCount - contract.trainsAssigned.length;
  const canSelectMore = selectedTrains.length < remainingSlots;

  const handleTrainToggle = (trainId: string) => {
    setSelectedTrains(prev => 
      prev.includes(trainId) 
        ? prev.filter(id => id !== trainId)
        : canSelectMore ? [...prev, trainId] : prev
    );
  };

  const handleAssign = () => {
    onAssignTrains(contract.id, selectedTrains);
    setSelectedTrains([]);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Train className="w-5 h-5" />
            Assign Trains - {contract?.companyName}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="text-sm text-muted-foreground">
            Select up to {remainingSlots} trains ({contract?.trainsAssigned.length}/{contract?.trainCount} assigned)
          </div>

          {contract?.trainsAssigned.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-medium">Currently Assigned:</p>
              <div className="flex flex-wrap gap-1">
                {contract.trainsAssigned.map((trainId: string) => (
                  <Badge key={trainId} variant="secondary">
                    {trainId}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2">
            <p className="text-sm font-medium">Available Trains:</p>
            <div className="max-h-48 overflow-y-auto space-y-2">
              {availableTrains.map((trainId) => (
                <div key={trainId} className="flex items-center space-x-2">
                  <Checkbox
                    id={trainId}
                    checked={selectedTrains.includes(trainId)}
                    onCheckedChange={() => handleTrainToggle(trainId)}
                    disabled={!canSelectMore && !selectedTrains.includes(trainId)}
                  />
                  <label htmlFor={trainId} className="text-sm">
                    {trainId}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleAssign}
              disabled={selectedTrains.length === 0}
            >
              Assign {selectedTrains.length} Train{selectedTrains.length !== 1 ? 's' : ''}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}