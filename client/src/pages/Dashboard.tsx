import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, TrendingDown, DollarSign, Activity, Users, Zap } from "lucide-react";
import AIInsightsPanel from "@/components/AIInsightsPanel";

export default function Dashboard() {
  // High-level analytics data
  const systemMetrics = {
    dailyRevenue: 2850000,
    revenueGrowth: 12.5,
    operationalEfficiency: 94.2,
    efficiencyTrend: 2.1,
    totalPassengers: 45230,
    passengerGrowth: -3.2,
    energyConsumption: 1250,
    energyEfficiency: 8.5,
  };

  const weeklyTrends = [
    { day: 'Mon', revenue: 2.1, passengers: 42, efficiency: 92 },
    { day: 'Tue', revenue: 2.3, passengers: 45, efficiency: 94 },
    { day: 'Wed', revenue: 2.8, passengers: 48, efficiency: 96 },
    { day: 'Thu', revenue: 2.6, passengers: 46, efficiency: 93 },
    { day: 'Fri', revenue: 3.1, passengers: 52, efficiency: 95 },
    { day: 'Sat', revenue: 2.9, passengers: 49, efficiency: 94 },
    { day: 'Sun', revenue: 2.4, passengers: 43, efficiency: 91 },
  ];

  const performanceInsights = [
    { metric: 'Peak Hour Utilization', value: '87%', status: 'good', change: '+5%' },
    { metric: 'Average Trip Duration', value: '28 min', status: 'warning', change: '+2 min' },
    { metric: 'System Reliability', value: '99.1%', status: 'excellent', change: '+0.3%' },
    { metric: 'Cost per Kilometer', value: '₹45', status: 'good', change: '-₹3' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'bg-green-500';
      case 'good': return 'bg-blue-500';
      case 'warning': return 'bg-yellow-500';
      case 'critical': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Executive Dashboard</h1>
          <p className="text-muted-foreground">
            Strategic insights and system-wide analytics
          </p>
        </div>
        <div className="text-right">
          <div className="text-sm text-muted-foreground">
            Data as of: {new Date().toLocaleDateString()}
          </div>
        </div>
      </div>

      {/* Key Financial & Operational Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Daily Revenue</p>
                <p className="text-2xl font-bold">₹{(systemMetrics.dailyRevenue / 100000).toFixed(1)}L</p>
                <div className="flex items-center gap-1 text-sm">
                  <TrendingUp className="w-4 h-4 text-green-500" />
                  <span className="text-green-500">+{systemMetrics.revenueGrowth}%</span>
                </div>
              </div>
              <DollarSign className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">System Efficiency</p>
                <p className="text-2xl font-bold">{systemMetrics.operationalEfficiency}%</p>
                <div className="flex items-center gap-1 text-sm">
                  <TrendingUp className="w-4 h-4 text-blue-500" />
                  <span className="text-blue-500">+{systemMetrics.efficiencyTrend}%</span>
                </div>
              </div>
              <Activity className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Daily Passengers</p>
                <p className="text-2xl font-bold">{(systemMetrics.totalPassengers / 1000).toFixed(1)}K</p>
                <div className="flex items-center gap-1 text-sm">
                  <TrendingDown className="w-4 h-4 text-red-500" />
                  <span className="text-red-500">{systemMetrics.passengerGrowth}%</span>
                </div>
              </div>
              <Users className="w-8 h-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Energy Efficiency</p>
                <p className="text-2xl font-bold">{systemMetrics.energyConsumption} kWh</p>
                <div className="flex items-center gap-1 text-sm">
                  <TrendingUp className="w-4 h-4 text-green-500" />
                  <span className="text-green-500">+{systemMetrics.energyEfficiency}%</span>
                </div>
              </div>
              <Zap className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Weekly Performance Trends */}
      <Card>
        <CardHeader>
          <h3 className="text-lg font-semibold">Weekly Performance Trends</h3>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {weeklyTrends.map((day, index) => (
              <div key={day.day} className="flex items-center justify-between p-3 rounded-lg bg-muted/20">
                <div className="font-medium">{day.day}</div>
                <div className="flex items-center gap-6 text-sm">
                  <div className="text-center">
                    <div className="text-muted-foreground">Revenue</div>
                    <div className="font-semibold">₹{day.revenue}L</div>
                  </div>
                  <div className="text-center">
                    <div className="text-muted-foreground">Passengers</div>
                    <div className="font-semibold">{day.passengers}K</div>
                  </div>
                  <div className="text-center">
                    <div className="text-muted-foreground">Efficiency</div>
                    <div className="font-semibold">{day.efficiency}%</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Performance Insights with AI */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold">System Performance Insights</h3>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {performanceInsights.map((insight, index) => (
                  <div key={index} className="flex items-center justify-between p-4 rounded-lg border">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(insight.status)}`} />
                      <div>
                        <p className="font-medium">{insight.metric}</p>
                        <p className="text-2xl font-bold">{insight.value}</p>
                      </div>
                    </div>
                    <Badge variant={insight.change.startsWith('+') && insight.status !== 'warning' ? 'default' : 'secondary'}>
                      {insight.change}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
        
        <AIInsightsPanel module="dashboard" />
      </div>
    </div>
  );
}