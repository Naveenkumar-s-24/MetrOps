import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Clock, AlertTriangle, Zap, TrendingUp } from 'lucide-react';

interface KPIData {
  onTimePercentage: number;
  breakdownFrequency: number;
  energyConsumption: number;
  passengerSatisfaction: number;
}

interface KPIDashboardProps {
  kpis: KPIData;
}

export default function KPIDashboard({ kpis }: KPIDashboardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">Key Performance Indicators</h3>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 border rounded">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-chart-2" />
              <span className="text-sm font-medium">On-Time Performance</span>
            </div>
            <div className="text-2xl font-bold text-chart-2">{kpis.onTimePercentage}%</div>
            <Progress value={kpis.onTimePercentage} className="h-2 mt-2" />
          </div>

          <div className="p-3 border rounded">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-4 h-4 text-chart-3" />
              <span className="text-sm font-medium">Breakdown Frequency</span>
            </div>
            <div className="text-2xl font-bold text-chart-3">{kpis.breakdownFrequency}</div>
            <div className="text-xs text-muted-foreground">per month</div>
          </div>

          <div className="p-3 border rounded">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-chart-4" />
              <span className="text-sm font-medium">Energy Consumption</span>
            </div>
            <div className="text-2xl font-bold text-chart-4">{kpis.energyConsumption}</div>
            <div className="text-xs text-muted-foreground">kWh/km</div>
          </div>

          <div className="p-3 border rounded">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-chart-1" />
              <span className="text-sm font-medium">Passenger Satisfaction</span>
            </div>
            <div className="text-2xl font-bold text-chart-1">{kpis.passengerSatisfaction}%</div>
            <Progress value={kpis.passengerSatisfaction} className="h-2 mt-2" />
          </div>
        </div>

        <div className="pt-2 border-t">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Overall System Health</span>
            <Badge className={`${
              kpis.onTimePercentage >= 95 && kpis.breakdownFrequency <= 2 ? 'bg-chart-2' : 'bg-chart-3'
            } text-white`}>
              {kpis.onTimePercentage >= 95 && kpis.breakdownFrequency <= 2 ? 'Excellent' : 'Good'}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}