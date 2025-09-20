import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, CheckCircle, Clock, Brain, X } from "lucide-react";

interface AIAlert {
  id: string;
  type: 'critical' | 'warning' | 'info';
  title: string;
  message: string;
  aiConfidence: number;
  timestamp: Date;
  actions: string[];
}

export default function AIAlertSystem() {
  const [alerts, setAlerts] = useState<AIAlert[]>([
    {
      id: '1',
      type: 'critical',
      title: 'Predictive Maintenance Alert',
      message: 'T003 brake system failure predicted with 85% confidence within 48 hours',
      aiConfidence: 85,
      timestamp: new Date(),
      actions: ['Schedule Maintenance', 'Inspect Now', 'Replace Train']
    },
    {
      id: '2', 
      type: 'warning',
      title: 'Shift Optimization',
      message: 'Evening shift efficiency can be improved by 15% with operator reallocation',
      aiConfidence: 78,
      timestamp: new Date(),
      actions: ['Apply Optimization', 'View Details']
    }
  ]);

  const dismissAlert = (id: string) => {
    setAlerts(alerts.filter(a => a.id !== id));
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'critical': return 'border-red-500 bg-red-50';
      case 'warning': return 'border-yellow-500 bg-yellow-50';
      case 'info': return 'border-blue-500 bg-blue-50';
      default: return 'border-gray-500 bg-gray-50';
    }
  };

  return (
    <div className="space-y-3">
      {alerts.map((alert) => (
        <Card key={alert.id} className={`border-l-4 ${getAlertColor(alert.type)}`}>
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-4 h-4" />
                  <h4 className="font-semibold text-sm">{alert.title}</h4>
                  <Badge variant="outline" className="text-xs">
                    <Brain className="w-3 h-3 mr-1" />
                    {alert.aiConfidence}% AI
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{alert.message}</p>
                <div className="flex gap-2">
                  {alert.actions.map((action, index) => (
                    <Button key={index} variant="outline" size="sm" className="text-xs">
                      {action}
                    </Button>
                  ))}
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={() => dismissAlert(alert.id)}>
                <X className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}