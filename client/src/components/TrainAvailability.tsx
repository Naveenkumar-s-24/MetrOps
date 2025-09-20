import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Train, CheckCircle, Wrench, Clock } from 'lucide-react';

interface TrainAvailabilityProps {
  inService: number;
  underMaintenance: number;
  delayed: number;
  total: number;
}

export default function TrainAvailability({ inService, underMaintenance, delayed, total }: TrainAvailabilityProps) {
  const availabilityRate = (inService / total) * 100;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Train className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">Train Availability</h3>
          <Badge className={`${availabilityRate >= 90 ? 'bg-chart-2' : 'bg-chart-3'} text-white`}>
            {availabilityRate.toFixed(0)}%
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-4 gap-2 text-center">
          <div className="p-3 bg-muted/20 rounded">
            <div className="text-2xl font-bold text-primary">{total}</div>
            <div className="text-xs text-muted-foreground">Total</div>
          </div>
          <div className="p-3 bg-chart-2/10 rounded">
            <div className="text-2xl font-bold text-chart-2">{inService}</div>
            <div className="text-xs text-muted-foreground">In Service</div>
          </div>
          <div className="p-3 bg-chart-3/10 rounded">
            <div className="text-2xl font-bold text-chart-3">{underMaintenance}</div>
            <div className="text-xs text-muted-foreground">Maintenance</div>
          </div>
          <div className="p-3 bg-chart-4/10 rounded">
            <div className="text-2xl font-bold text-chart-4">{delayed}</div>
            <div className="text-xs text-muted-foreground">Delayed</div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-chart-2" />
              <span className="text-sm">In Service</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">{inService}</span>
              <div className="w-20">
                <Progress value={(inService / total) * 100} className="h-2" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Wrench className="w-4 h-4 text-chart-3" />
              <span className="text-sm">Under Maintenance</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">{underMaintenance}</span>
              <div className="w-20">
                <Progress value={(underMaintenance / total) * 100} className="h-2" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-chart-4" />
              <span className="text-sm">Delayed</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">{delayed}</span>
              <div className="w-20">
                <Progress value={(delayed / total) * 100} className="h-2" />
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}