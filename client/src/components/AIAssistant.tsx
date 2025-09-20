import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { MessageCircle, Send, Bot, User, Sparkles } from "lucide-react";

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  suggestions?: string[];
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: 'Hello! I\'m your MetrOps AI Assistant. I can help you with train operations, maintenance scheduling, shift optimization, and more. What would you like to know?',
      timestamp: new Date(),
      suggestions: [
        'Show maintenance predictions',
        'Optimize shift schedules', 
        'Analyze contract performance',
        'What-if scenario analysis'
      ]
    },
    {
      id: '2',
      type: 'ai',
      content: '🚨 Current System Status: 18 trains operational, 3 in maintenance. T003 requires brake inspection within 7 days (75% probability). Evening shift needs 2 additional operators.',
      timestamp: new Date(),
      suggestions: [
        'Create maintenance job card',
        'Schedule brake inspection',
        'Assign additional operators',
        'View detailed predictions'
      ]
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const handleJobCardUpdate = () => {
      const updateMessage: Message = {
        id: Date.now().toString(),
        type: 'ai',
        content: '✅ Job card created successfully! I\'ve updated the resource allocation and optimized the maintenance schedule. The new task is estimated to take 2 hours.',
        timestamp: new Date(),
        suggestions: [
          'View updated schedule',
          'Check resource allocation',
          'Optimize more tasks'
        ]
      };
      setMessages(prev => [...prev, updateMessage]);
    };
    
    window.addEventListener('jobCardUpdated', handleJobCardUpdate);
    return () => window.removeEventListener('jobCardUpdated', handleJobCardUpdate);
  }, []);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    setTimeout(() => {
      const aiResponse = generateAIResponse(inputMessage);
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (userInput: string): Message => {
    const input = userInput.toLowerCase();
    
    let response = '';
    let suggestions: string[] = [];

    if (input.includes('maintenance') || input.includes('repair')) {
      response = 'Based on current data, I recommend prioritizing maintenance for trains T003 and T007. T003 has a 75% probability of requiring brake system attention within 7 days. Would you like me to create maintenance job cards?';
      suggestions = ['Create job cards', 'View maintenance schedule', 'Check spare parts inventory'];
    } else if (input.includes('shift') || input.includes('schedule')) {
      response = 'Current shift analysis shows evening shift is understaffed by 2 operators. I suggest redistributing workload and adding overtime for morning shift operators. This could improve efficiency by 12%.';
      suggestions = ['Apply optimization', 'View shift details', 'Check operator availability'];
    } else if (input.includes('contract') || input.includes('advertisement')) {
      response = 'Contract performance analysis: Nippon Paints contract is performing 15% above expected revenue. I recommend similar pricing for future paint industry contracts. Kerala Tourism contract has optimal train assignment.';
      suggestions = ['View revenue trends', 'Optimize train assignments', 'Generate contract report'];
    } else if (input.includes('train') && input.includes('status')) {
      response = 'Current fleet status: 18 operational, 3 in maintenance, 1 withdrawn. T005 clearance expires in 2 days. T002 and T008 are scheduled for maintenance this week.';
      suggestions = ['Renew clearances', 'Schedule maintenance', 'View train details'];
    } else if (input.includes('what-if') || input.includes('scenario')) {
      response = 'I can simulate various operational scenarios. Popular simulations include train failures, staff shortages, and weather disruptions. Each provides impact analysis and recommendations.';
      suggestions = ['Run train failure simulation', 'Analyze staff shortage', 'Weather impact assessment'];
    } else {
      response = 'I can help you with various MetrOps tasks including maintenance predictions, shift optimization, contract analysis, and operational insights. What specific area would you like assistance with?';
      suggestions = ['Train maintenance', 'Shift management', 'Contract optimization', 'System analytics'];
    }

    return {
      id: Date.now().toString(),
      type: 'ai',
      content: response,
      timestamp: new Date(),
      suggestions
    };
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputMessage(suggestion);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <Card className="h-96 flex flex-col w-full max-w-full overflow-hidden">
      <CardHeader className="pb-2 flex-shrink-0">
        <div className="flex items-center gap-2">
          <Bot className="w-5 h-5 text-blue-500" />
          <h3 className="font-semibold">AI Assistant</h3>
          <Badge variant="outline" className="ml-auto">
            <Sparkles className="w-3 h-3 mr-1" />
            Smart
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="flex-1 flex flex-col p-0 min-h-0">
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex gap-2 max-w-[85%] ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.type === 'user' ? 'bg-primary text-primary-foreground' : 'bg-blue-100 text-blue-600'
                  }`}>
                    {message.type === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>
                  
                  <div className={`rounded-lg p-3 break-words ${
                    message.type === 'user' 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-muted'
                  }`}>
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                    
                    {message.suggestions && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {message.suggestions.map((suggestion, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            size="sm"
                            className="text-xs h-6"
                            onClick={() => handleSuggestionClick(suggestion)}
                          >
                            {suggestion}
                          </Button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-muted rounded-lg p-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
        
        <div className="p-4 border-t flex-shrink-0">
          <div className="flex gap-2">
            <Input
              placeholder="Ask me anything about MetrOps..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1"
            />
            <Button 
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isTyping}
              size="sm"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}