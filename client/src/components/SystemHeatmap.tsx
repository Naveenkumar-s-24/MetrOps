import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Train } from 'lucide-react';

interface HeatmapItem {
  id: string;
  name: string;
  type: 'station' | 'train';
  status: 'healthy' | 'warning' | 'critical';
  position: { x: number; y: number };
}

interface SystemHeatmapProps {
  items: HeatmapItem[];
}

export default function SystemHeatmap({ items }: SystemHeatmapProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'bg-chart-2';
      case 'warning': return 'bg-chart-3';
      case 'critical': return 'bg-destructive';
      default: return 'bg-muted';
    }
  };

  const statusCounts = items.reduce((acc, item) => {
    acc[item.status] = (acc[item.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            <h3 className="font-semibold">System Health Map</h3>
          </div>
          <div className="flex gap-2">
            <Badge className="bg-chart-2 text-white">
              {statusCounts.healthy || 0} Healthy
            </Badge>
            <Badge className="bg-chart-3 text-white">
              {statusCounts.warning || 0} Warning
            </Badge>
            <Badge className="bg-destructive text-white">
              {statusCounts.critical || 0} Critical
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="relative h-64 bg-muted/10 rounded border">
          {items.map((item) => (
            <div
              key={item.id}
              className={`absolute w-3 h-3 rounded-full ${getStatusColor(item.status)} cursor-pointer hover:scale-125 transition-transform`}
              style={{
                left: `${item.position.x}%`,
                top: `${item.position.y}%`,
                transform: 'translate(-50%, -50%)'
              }}
              title={`${item.name} - ${item.status}`}
            >
              {item.type === 'train' && (
                <Train className="w-2 h-2 text-white absolute top-0.5 left-0.5" />
              )}
            </div>
          ))}
          
          <div className="absolute bottom-2 left-2 text-xs text-muted-foreground">
            Metro Line Network View
          </div>
        </div>
        
        <div className="mt-4 grid grid-cols-2 gap-4">
          <div>
            <h4 className="text-sm font-medium mb-2">Stations</h4>
            <div className="space-y-1">
              {items.filter(i => i.type === 'station').slice(0, 3).map(station => (
                <div key={station.id} className="flex items-center gap-2 text-sm">
                  <div className={`w-2 h-2 rounded-full ${getStatusColor(station.status)}`} />
                  <span>{station.name}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-medium mb-2">Trains</h4>
            <div className="space-y-1">
              {items.filter(i => i.type === 'train').slice(0, 3).map(train => (
                <div key={train.id} className="flex items-center gap-2 text-sm">
                  <div className={`w-2 h-2 rounded-full ${getStatusColor(train.status)}`} />
                  <span>{train.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}