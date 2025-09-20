import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

interface MetroOverviewProps {
  stats: {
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
  };
}

export default function MetroOverview({ stats }: MetroOverviewProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Fleet Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Total Trains:</span>
              <Badge variant="outline">{stats.totalTrains}</Badge>
            </div>
            <div className="flex justify-between">
              <span>Operational:</span>
              <Badge variant="default">{stats.operational}</Badge>
            </div>
            <div className="flex justify-between">
              <span>Maintenance:</span>
              <Badge variant="secondary">{stats.maintenance}</Badge>
            </div>
            <div className="flex justify-between">
              <span>Withdrawn:</span>
              <Badge variant="destructive">{stats.withdrawn}</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Clearance Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Pending:</span>
              <Badge variant="secondary">{stats.clearancePending}</Badge>
            </div>
            <div className="flex justify-between">
              <span>Cleared:</span>
              <Badge variant="default">{stats.clearanceCleared}</Badge>
            </div>
            <div className="flex justify-between">
              <span>Expired:</span>
              <Badge variant="destructive">{stats.clearanceExpired}</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Performance Metrics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Efficiency:</span>
              <Badge variant="default">{stats.overallEfficiency}%</Badge>
            </div>
            <div className="flex justify-between">
              <span>Punctuality:</span>
              <Badge variant="default">{stats.currentPunctuality}%</Badge>
            </div>
            <div className="flex justify-between">
              <span>Target:</span>
              <Badge variant="outline">{stats.punctualityTarget}%</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="md:col-span-2 lg:col-span-3">
        <CardHeader>
          <CardTitle>Mileage Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex justify-between">
              <span>Total Mileage:</span>
              <Badge variant="outline">{(stats.totalMileage / 1000000).toFixed(2)}M km</Badge>
            </div>
            <div className="flex justify-between">
              <span>Average Mileage:</span>
              <Badge variant="outline">{(stats.avgMileage / 1000).toFixed(0)}K km</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}