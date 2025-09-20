import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Train, CheckCircle, AlertTriangle, Wrench, Clock } from "lucide-react";

interface MetroStats {
  totalTrains: number;
  operational: number;
  maintenance: number;
  withdrawn: number;
  clearancePending: number;
  clearanceCleared: number;
  clearanceExpired: number;
  overallEfficiency: number;
  punctualityTarget: number;
  currentPunctuality: number;
  totalMileage: number;
  avgMileage: number;
}

interface MetroOverviewProps {
  stats: MetroStats;
}

export default function MetroOverview({ stats }: MetroOverviewProps) {
  const operationalPercentage = (stats.operational / stats.totalTrains) * 100;
  const clearanceHealth = (stats.clearanceCleared / stats.totalTrains) * 100;
  const punctualityStatus = stats.currentPunctuality >= stats.punctualityTarget;

  return (
    <Card data-testid="card-Metro-overview">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <div className="flex items-center gap-2">
          <Train className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">Metro Overview</h3>
          <Badge 
            className={`${punctualityStatus ? 'bg-chart-2' : 'bg-chart-3'} text-white`}
            data-testid="badge-punctuality-status"
          >
            {punctualityStatus ? 'ON TARGET' : 'BELOW TARGET'}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        
        {/* Key Metrics Grid */}
        <div className="grid grid-cols-4 gap-4">
          <div className="text-center p-3 bg-muted/20 rounded-lg">
            <div className="text-2xl font-bold text-primary" data-testid="text-total-trains">
              {stats.totalTrains}
            </div>
            <div className="text-sm text-muted-foreground">Total Trains</div>
          </div>
          <div className="text-center p-3 bg-muted/20 rounded-lg">
            <div className="text-2xl font-bold text-chart-2" data-testid="text-operational-trains">
              {stats.operational}
            </div>
            <div className="text-sm text-muted-foreground">Operational</div>
          </div>
          <div className="text-center p-3 bg-muted/20 rounded-lg">
            <div className="text-2xl font-bold text-primary" data-testid="text-current-punctuality">
              {stats.currentPunctuality}%
            </div>
            <div className="text-sm text-muted-foreground">Punctuality</div>
          </div>
          <div className="text-center p-3 bg-muted/20 rounded-lg">
            <div className="text-2xl font-bold text-chart-1" data-testid="text-efficiency">
              {stats.overallEfficiency}%
            </div>
            <div className="text-sm text-muted-foreground">Efficiency</div>
          </div>
        </div>

        {/* Train Status Breakdown */}
        <div className="space-y-3">
          <h4 className="font-medium">Train Status Distribution</h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-chart-2" />
                <span className="text-sm">Operational</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium" data-testid="text-operational-count">
                  {stats.operational}
                </span>
                <div className="w-20">
                  <Progress value={operationalPercentage} className="h-2" />
                </div>
                <span className="text-xs text-muted-foreground w-12">
                  {operationalPercentage.toFixed(0)}%
                </span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Wrench className="w-4 h-4 text-chart-3" />
                <span className="text-sm">Maintenance</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium" data-testid="text-maintenance-count">
                  {stats.maintenance}
                </span>
                <div className="w-20">
                  <Progress value={(stats.maintenance / stats.totalTrains) * 100} className="h-2" />
                </div>
                <span className="text-xs text-muted-foreground w-12">
                  {((stats.maintenance / stats.totalTrains) * 100).toFixed(0)}%
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-destructive" />
                <span className="text-sm">Withdrawn</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium" data-testid="text-withdrawn-count">
                  {stats.withdrawn}
                </span>
                <div className="w-20">
                  <Progress value={(stats.withdrawn / stats.totalTrains) * 100} className="h-2" />
                </div>
                <span className="text-xs text-muted-foreground w-12">
                  {((stats.withdrawn / stats.totalTrains) * 100).toFixed(0)}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Clearance Status */}
        <div className="space-y-3">
          <h4 className="font-medium">Clearance Status</h4>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-2 border rounded">
              <div className="text-lg font-bold text-chart-2" data-testid="text-cleared-count">
                {stats.clearanceCleared}
              </div>
              <div className="text-xs text-muted-foreground">Cleared</div>
            </div>
            <div className="text-center p-2 border rounded">
              <div className="text-lg font-bold text-chart-3" data-testid="text-pending-count">
                {stats.clearancePending}
              </div>
              <div className="text-xs text-muted-foreground">Pending</div>
            </div>
            <div className="text-center p-2 border rounded">
              <div className="text-lg font-bold text-destructive" data-testid="text-expired-count">
                {stats.clearanceExpired}
              </div>
              <div className="text-xs text-muted-foreground">Expired</div>
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Clearance Health</span>
              <span className="font-medium" data-testid="text-clearance-health">
                {clearanceHealth.toFixed(0)}%
              </span>
            </div>
            <Progress value={clearanceHealth} className="h-2" />
          </div>
        </div>

        {/* Performance Targets */}
        <div className="space-y-3">
          <h4 className="font-medium">Performance Targets</h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Punctuality Target</span>
              <span className="text-sm font-medium" data-testid="text-punctuality-target">
                {stats.punctualityTarget}%
              </span>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Current Achievement</span>
                <span 
                  className={`font-medium ${punctualityStatus ? 'text-chart-2' : 'text-destructive'}`}
                  data-testid="text-punctuality-achievement"
                >
                  {stats.currentPunctuality}%
                </span>
              </div>
              <Progress 
                value={(stats.currentPunctuality / stats.punctualityTarget) * 100} 
                className="h-2" 
              />
            </div>
          </div>
        </div>

        {/* Metro Mileage */}
        <div className="space-y-2">
          <h4 className="font-medium">Metro Mileage</h4>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-lg font-bold text-primary" data-testid="text-total-mileage">
                {(stats.totalMileage / 1000).toFixed(0)}K km
              </div>
              <div className="text-xs text-muted-foreground">Total Mileage</div>
            </div>
            <div>
              <div className="text-lg font-bold text-chart-1" data-testid="text-average-mileage">
                {(stats.avgMileage / 1000).toFixed(1)}K km
              </div>
              <div className="text-xs text-muted-foreground">Average per Train</div>
            </div>
          </div>
        </div>

      </CardContent>
    </Card>
  );
}