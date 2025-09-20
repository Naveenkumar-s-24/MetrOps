import React, { useState } from 'react';
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bell, Brain, Clock, CheckCircle } from "lucide-react";

interface SmartNotification {
  id: string;
  priority: 'high' | 'medium' | 'low';
  title: string;
  message: string;
  aiGenerated: boolean;
  timestamp: Date;
  read: boolean;
}

export default function AISmartNotifications() {
  const [notifications, setNotifications] = useState<SmartNotification[]>([
    {
      id: '1',
      priority: 'high',
      title: 'Maintenance Window Optimization',
      message: 'AI suggests scheduling T005 maintenance during 2-4 AM for minimal disruption',
      aiGenerated: true,
      timestamp: new Date(),
      read: false
    },
    {
      id: '2',
      priority: 'medium', 
      title: 'Revenue Opportunity',
      message: 'Contract pricing can be increased by 8% based on market analysis',
      aiGenerated: true,
      timestamp: new Date(),
      read: false
    },
    {
      id: '3',
      priority: 'low',
      title: 'Shift Pattern Insight',
      message: 'Morning shift productivity peaks at 9 AM - consider task scheduling',
      aiGenerated: true,
      timestamp: new Date(),
      read: true
    }
  ]);

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-blue-500" />
            <h3 className="font-semibold">Smart Notifications</h3>
          </div>
          {unreadCount > 0 && (
            <Badge variant="destructive" className="text-xs">
              {unreadCount} new
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {notifications.map((notification) => (
            <div 
              key={notification.id} 
              className={`p-3 rounded-lg border ${notification.read ? 'bg-muted/20' : 'bg-background'}`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Badge className={`text-xs ${getPriorityColor(notification.priority)}`}>
                    {notification.priority}
                  </Badge>
                  {notification.aiGenerated && (
                    <Badge variant="outline" className="text-xs">
                      <Brain className="w-3 h-3 mr-1" />
                      AI
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  {notification.timestamp.toLocaleTimeString()}
                </div>
              </div>
              <h4 className="font-medium text-sm mb-1">{notification.title}</h4>
              <p className="text-sm text-muted-foreground mb-2">{notification.message}</p>
              {!notification.read && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="text-xs"
                  onClick={() => markAsRead(notification.id)}
                >
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Mark as Read
                </Button>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}