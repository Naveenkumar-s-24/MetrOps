import React from 'react';
import AIAssistant from '@/components/AIAssistant';

export default function AIAssistantPage() {
  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">AI Assistant</h1>
          <p className="text-muted-foreground">
            Intelligent operational support and natural language queries
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="lg:col-span-1">
          <AIAssistant />
        </div>
        
        <div className="lg:col-span-1">
          <div className="space-y-4">
            <div className="p-4 bg-muted/20 rounded-lg">
              <h3 className="font-semibold mb-2">Quick Commands</h3>
              <div className="space-y-2 text-sm">
                <p>• "Show maintenance predictions"</p>
                <p>• "Optimize shift schedules"</p>
                <p>• "What trains need attention?"</p>
                <p>• "Run train failure simulation"</p>
                <p>• "Analyze contract performance"</p>
              </div>
            </div>
            
            <div className="p-4 bg-muted/20 rounded-lg">
              <h3 className="font-semibold mb-2">AI Capabilities</h3>
              <div className="space-y-2 text-sm">
                <p>• Predictive maintenance analysis</p>
                <p>• Resource optimization suggestions</p>
                <p>• Operational risk assessment</p>
                <p>• Performance trend analysis</p>
                <p>• Natural language interaction</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}