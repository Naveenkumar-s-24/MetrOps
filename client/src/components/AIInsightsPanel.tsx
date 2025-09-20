import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Brain, TrendingUp, AlertTriangle, Lightbulb, Clock } from "lucide-react";

interface AIInsightsPanelProps {
  module: 'dashboard' | 'trains' | 'jobs' | 'shifts' | 'contracts';
  data?: any;
}

export default function AIInsightsPanel({ module, data }: AIInsightsPanelProps) {
  const [insights, setInsights] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadInsights();
    
    // Listen for job card updates
    const handleJobCardUpdate = () => {
      if (module === 'jobs') {
        loadInsights();
      }
    };
    
    window.addEventListener('jobCardUpdated', handleJobCardUpdate);
    return () => window.removeEventListener('jobCardUpdated', handleJobCardUpdate);
  }, [module, data]);

  const loadInsights = async () => {
    setLoading(true);
    
    // Set immediate fallback data
    const fallbackInsights = getFallbackInsights(module);
    setInsights(fallbackInsights);
    
    try {
      let endpoint = '';
      switch (module) {
        case 'dashboard':
          endpoint = '/api/ai/dashboard-insights';
          break;
        case 'trains':
          endpoint = '/api/ai/maintenance-predictions';
          break;
        case 'jobs':
          endpoint = '/api/ai/optimize-jobs';
          break;
        case 'shifts':
          endpoint = '/api/ai/optimize-shifts';
          break;
        case 'contracts':
          endpoint = '/api/ai/contract-analysis';
          break;
      }

      const response = await fetch(endpoint, {
        method: module === 'jobs' || module === 'shifts' ? 'POST' : 'GET',
        headers: { 'Content-Type': 'application/json' },
        body: (module === 'jobs' || module === 'shifts') ? JSON.stringify(data || {}) : undefined,
      });
      
      if (response.ok) {
        const result = await response.json();
        setInsights(result);
      }
    } catch (error) {
      console.error('Failed to load AI insights, using fallback:', error);
      // Fallback already set above
    } finally {
      setLoading(false);
    }
  };

  const getFallbackInsights = (module: string) => {
    switch (module) {
      case 'dashboard':
        return {
          keyInsights: [
            'Overall efficiency up 5% this week',
            'Peak hour performance optimal', 
            'Maintenance costs trending down'
          ],
          alerts: [
            { type: 'maintenance', message: 'T003 requires attention', severity: 'high' },
            { type: 'schedule', message: 'Evening shift understaffed', severity: 'medium' }
          ],
          predictions: [
            'Expected 12% increase in ridership next month',
            'Maintenance window optimization could save 20% costs'
          ]
        };
      case 'trains':
        return {
          urgentMaintenance: ['T001 - Brake system check', 'T005 - Engine inspection'],
          predictedFailures: [{ train: 'T003', probability: 0.75, timeframe: '7 days' }],
          recommendations: ['Schedule preventive maintenance for high-mileage trains']
        };
      case 'jobs':
        return {
          resourceAllocation: [
            'Assign 3 technicians to critical tasks', 
            'Use backup equipment for T002',
            'New job card created - optimizing schedule'
          ],
          timeEstimates: { 
            'brake_repair': '4 hours', 
            'engine_service': '6 hours',
            'new_task': '2 hours'
          }
        };
      case 'shifts':
        return {
          recommendations: ['Redistribute workload for evening shift', 'Add extra staff during peak hours'],
          staffingNeeds: ['2 additional operators needed for morning shift']
        };
      case 'contracts':
        return {
          insights: ['Contract C001 showing 15% above expected revenue', 'Seasonal trends favor platform ads'],
          revenueOptimization: ['Increase rates for high-traffic routes', 'Bundle packages for long-term clients']
        };
      default:
        return {};
    }
  };

  const renderInsights = () => {
    if (!insights) return null;

    switch (module) {
      case 'dashboard':
        return (
          <div className="space-y-3">
            <div>
              <h5 className="font-medium text-sm mb-2 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-blue-500" />
                Key Insights
              </h5>
              <ul className="space-y-1">
                {insights.keyInsights?.map((insight: string, index: number) => (
                  <li key={index} className="text-sm text-muted-foreground">• {insight}</li>
                ))}
              </ul>
            </div>
            
            <div>
              <h5 className="font-medium text-sm mb-2 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-orange-500" />
                AI Alerts
              </h5>
              <div className="space-y-1">
                {insights.alerts?.map((alert: any, index: number) => (
                  <div key={index} className="flex items-center gap-2">
                    <Badge variant={alert.severity === 'high' ? 'destructive' : 'secondary'} className="text-xs">
                      {alert.severity}
                    </Badge>
                    <span className="text-sm text-muted-foreground">{alert.message}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'trains':
        return (
          <div className="space-y-3">
            <div>
              <h5 className="font-medium text-sm mb-2">Urgent Maintenance</h5>
              <ul className="space-y-1">
                {insights.urgentMaintenance?.map((item: string, index: number) => (
                  <li key={index} className="text-sm text-muted-foreground">• {item}</li>
                ))}
              </ul>
            </div>
            
            <div>
              <h5 className="font-medium text-sm mb-2">Predicted Failures</h5>
              <div className="space-y-1">
                {insights.predictedFailures?.map((failure: any, index: number) => (
                  <div key={index} className="text-sm">
                    <Badge variant="outline" className="mr-2">{failure.train}</Badge>
                    <span className="text-muted-foreground">
                      {Math.round(failure.probability * 100)}% risk in {failure.timeframe}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'jobs':
        return (
          <div className="space-y-3">
            <div>
              <h5 className="font-medium text-sm mb-2">Resource Allocation</h5>
              <ul className="space-y-1">
                {insights.resourceAllocation?.map((item: string, index: number) => (
                  <li key={index} className="text-sm text-muted-foreground">• {item}</li>
                ))}
              </ul>
            </div>
            
            <div>
              <h5 className="font-medium text-sm mb-2">Time Estimates</h5>
              <div className="space-y-1">
                {Object.entries(insights.timeEstimates || {}).map(([task, time]) => (
                  <div key={task} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{task.replace('_', ' ')}</span>
                    <Badge variant="outline">{time as string}</Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'shifts':
        return (
          <div className="space-y-3">
            <div>
              <h5 className="font-medium text-sm mb-2">Staffing Recommendations</h5>
              <ul className="space-y-1">
                {insights.recommendations?.map((rec: string, index: number) => (
                  <li key={index} className="text-sm text-muted-foreground">• {rec}</li>
                ))}
              </ul>
            </div>
            
            <div>
              <h5 className="font-medium text-sm mb-2">Staffing Needs</h5>
              <ul className="space-y-1">
                {insights.staffingNeeds?.map((need: string, index: number) => (
                  <li key={index} className="text-sm text-muted-foreground">• {need}</li>
                ))}
              </ul>
            </div>
          </div>
        );

      case 'contracts':
        return (
          <div className="space-y-3">
            <div>
              <h5 className="font-medium text-sm mb-2">Performance Insights</h5>
              <ul className="space-y-1">
                {insights.insights?.map((insight: string, index: number) => (
                  <li key={index} className="text-sm text-muted-foreground">• {insight}</li>
                ))}
              </ul>
            </div>
            
            <div>
              <h5 className="font-medium text-sm mb-2">Revenue Optimization</h5>
              <ul className="space-y-1">
                {insights.revenueOptimization?.map((opt: string, index: number) => (
                  <li key={index} className="text-sm text-muted-foreground">• {opt}</li>
                ))}
              </ul>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Card className="h-fit">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className="w-4 h-4 text-purple-500" />
            <h3 className="font-semibold text-sm">AI Insights</h3>
            {loading && <Clock className="w-3 h-3 animate-spin" />}
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={loadInsights}
            className="h-6 w-6 p-0"
          >
            <Clock className="w-3 h-3" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-48">
          {renderInsights()}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}