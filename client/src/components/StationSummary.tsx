import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { MapPin, Users, Wrench, TrendingUp } from 'lucide-react';

interface Station {
  id: string;
  name: string;
  status: 'open' | 'closed' | 'maintenance';
  passengerCount: number;
  trend: 'up' | 'down' | 'stable';
  maintenancePending: number;
}

interface StationSummaryProps {
  stations: Station[];
}

export default function StationSummary({ stations }: StationSummaryProps) {
  const openStations = stations.filter(s => s.status === 'open').length;
  const totalPassengers = stations.reduce((sum, s) => sum + s.passengerCount, 0);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">Station Summary</h3>
          <Badge variant="outline">{openStations}/{stations.length} Open</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="p-2 bg-chart-2/10 rounded">
            <div className="text-xl font-bold text-chart-2">{openStations}</div>
            <div className="text-xs text-muted-foreground">Open</div>
          </div>
          <div className="p-2 bg-chart-3/10 rounded">
            <div className="text-xl font-bold text-chart-3">
              {stations.filter(s => s.status === 'maintenance').length}
            </div>
            <div className="text-xs text-muted-foreground">Maintenance</div>
          </div>
          <div className="p-2 bg-destructive/10 rounded">
            <div className="text-xl font-bold text-destructive">
              {stations.filter(s => s.status === 'closed').length}
            </div>
            <div className="text-xs text-muted-foreground">Closed</div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Total Passengers</span>
            <span className="font-medium">{totalPassengers.toLocaleString()}</span>
          </div>
          
          {stations.slice(0, 4).map(station => (
            <div key={station.id} className="flex items-center justify-between p-2 border rounded">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${
                  station.status === 'open' ? 'bg-chart-2' : 
                  station.status === 'maintenance' ? 'bg-chart-3' : 'bg-destructive'
                }`} />
                <span className="text-sm font-medium">{station.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-3 h-3" />
                <span className="text-xs">{station.passengerCount}</span>
                <TrendingUp className={`w-3 h-3 ${
                  station.trend === 'up' ? 'text-chart-2' : 
                  station.trend === 'down' ? 'text-destructive' : 'text-muted-foreground'
                }`} />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}