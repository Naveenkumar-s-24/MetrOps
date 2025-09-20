import React from 'react';
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, TrendingDown, Brain, Target } from "lucide-react";

export default function AIPerformanceAnalytics() {
  const metrics = [
    {
      title: 'AI Prediction Accuracy',
      value: 87,
      trend: 'up',
      change: '+5%',
      description: 'Maintenance predictions vs actual failures'
    },
    {
      title: 'Cost Optimization',
      value: 23,
      trend: 'up', 
      change: '+₹2.3L',
      description: 'Monthly savings from AI recommendations'
    },
    {
      title: 'Efficiency Improvement',
      value: 15,
      trend: 'up',
      change: '+3%',
      description: 'Overall operational efficiency gain'
    },
    {
      title: 'Alert Response Time',
      value: 78,
      trend: 'down',
      change: '-12min',
      description: 'Average time to respond to AI alerts'
    }
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-purple-500" />
          <h3 className="font-semibold">AI Performance Analytics</h3>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {metrics.map((metric, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{metric.title}</span>
                <div className="flex items-center gap-2">
                  {metric.trend === 'up' ? (
                    <TrendingUp className="w-4 h-4 text-green-500" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-500" />
                  )}
                  <Badge variant="outline" className="text-xs">
                    {metric.change}
                  </Badge>
                </div>
              </div>
              <Progress value={metric.value} className="h-2" />
              <p className="text-xs text-muted-foreground">{metric.description}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}