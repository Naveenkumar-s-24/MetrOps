import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';
import { Train, MapPin, Wrench, Clock, Gauge } from 'lucide-react';

interface TrainDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  train: {
    number: string;
    status: 'operational' | 'maintenance' | 'withdrawn';
    clearanceStatus: 'pending' | 'cleared' | 'expired';
    mileage: number;
    location: string;
    maintenanceDue: string;
  } | null;
}

export default function TrainDetailsDialog({ open, onOpenChange, train }: TrainDetailsDialogProps) {
  if (!train) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational': return 'bg-chart-2';
      case 'maintenance': return 'bg-chart-3';
      case 'withdrawn': return 'bg-destructive';
      default: return 'bg-muted';
    }
  };

  const mileageProgress = Math.min((train.mileage / 50000) * 100, 100);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Train className="w-5 h-5" />
            Train {train.number} Details
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-medium">Status</span>
            <Badge className={`${getStatusColor(train.status)} text-white`}>
              {train.status}
            </Badge>
          </div>

          <div className="flex items-center justify-between">
            <span className="font-medium">Clearance Status</span>
            <Badge variant={train.clearanceStatus === 'cleared' ? 'default' : 'destructive'}>
              {train.clearanceStatus}
            </Badge>
          </div>

          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center gap-2 mb-2">
                <Gauge className="w-4 h-4" />
                <span className="font-medium">Mileage</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Current: {train.mileage.toLocaleString()} km</span>
                  <span>Target: 50,000 km</span>
                </div>
                <Progress value={mileageProgress} className="h-2" />
              </div>
            </CardContent>
          </Card>

          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span className="font-medium">Location:</span>
            <span>{train.location}</span>
          </div>

          <div className="flex items-center gap-2">
            <Wrench className="w-4 h-4" />
            <span className="font-medium">Next Maintenance:</span>
            <span>{train.maintenanceDue}</span>
          </div>

          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span className="font-medium">Last Updated:</span>
            <span>{new Date().toLocaleString()}</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}