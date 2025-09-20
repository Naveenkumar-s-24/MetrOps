import { useState, useEffect } from 'react';
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Calculator, AlertTriangle, CheckCircle, Clock, Brain, TrendingUp, Lightbulb, Target } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface SimulationScenario {
  id: string;
  name: string;
  description: string;
  parameters: Record<string, any>;
  results: {
    impact: "low" | "medium" | "high" | "critical";
    punctuality: number;
    efficiency: number;
    cost: number;
    risks: string[];
    recommendations: string[];
    aiInsights?: {
      predictedOutcome: string;
      alternativeScenarios: string[];
      preventiveMeasures: string[];
      resourceOptimization: string[];
    };
    confidence?: number;
  };
}

interface WhatIfSimulatorProps {
  onRunSimulation: (scenario: any) => void;
}

export default function WhatIfSimulator({ onRunSimulation }: WhatIfSimulatorProps) {
  const [selectedTrain, setSelectedTrain] = useState<string>("");
  const [scenario, setScenario] = useState<string>("");
  const [customParameters, setCustomParameters] = useState<Record<string, string>>({});
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationResults, setSimulationResults] = useState<SimulationScenario | null>(null);
  const [useAI, setUseAI] = useState(true);
  const [predictiveInsights, setPredictiveInsights] = useState<string[]>([]);
  const [loadingInsights, setLoadingInsights] = useState(false);

  const scenarios = [
    { value: "train_failure", label: "Train Failure", description: "Simulate impact of train breakdown" },
    { value: "maintenance_delay", label: "Maintenance Delay", description: "Extended maintenance affecting schedule" },
    { value: "staff_shortage", label: "Staff Shortage", description: "Reduced operator availability" },
    { value: "clearance_expired", label: "Clearance Expired", description: "Train clearance expiry impact" },
    { value: "peak_demand", label: "Peak Demand", description: "High passenger load scenario" },
    { value: "power_outage", label: "Power Outage", description: "Electrical system failure affecting operations" },
    { value: "signal_failure", label: "Signal Failure", description: "Traffic signal malfunction causing delays" },
    { value: "weather_disruption", label: "Weather Disruption", description: "Heavy rain/flood affecting train services" },
    { value: "emergency_evacuation", label: "Emergency Evacuation", description: "Station evacuation due to security threat" },
    { value: "track_obstruction", label: "Track Obstruction", description: "Foreign object blocking railway tracks" },
    { value: "multiple_train_failure", label: "Multiple Train Failure", description: "Simultaneous breakdown of multiple trains" },
    { value: "cyber_attack", label: "Cyber Attack", description: "IT system compromise affecting operations" },
    { value: "strike_action", label: "Strike Action", description: "Staff strike impacting service delivery" },
    { value: "overcrowding", label: "Station Overcrowding", description: "Excessive passenger volume at stations" },
    { value: "medical_emergency", label: "Medical Emergency", description: "Passenger medical incident requiring response" },
    { value: "fire_incident", label: "Fire Incident", description: "Fire emergency at station or train" },
    { value: "vandalism", label: "Vandalism", description: "Property damage affecting operations" },
    { value: "communication_failure", label: "Communication Failure", description: "Radio/communication system breakdown" },
  ];

  const trains = Array.from({ length: 25 }, (_, i) => `T${String(i + 1).padStart(3, '0')}`);

  useEffect(() => {
    loadPredictiveInsights();
  }, []);

  const loadPredictiveInsights = async () => {
    setLoadingInsights(true);
    try {
      const response = await fetch('/api/simulate/predictive-insights');
      const data = await response.json();
      setPredictiveInsights(data.insights || []);
    } catch (error) {
      console.error('Failed to load insights:', error);
    } finally {
      setLoadingInsights(false);
    }
  };

  const handleRunSimulation = async () => {
    if (!selectedTrain || !scenario) return;

    setIsSimulating(true);
    
    if (useAI) {
      try {
        const response = await fetch('/api/simulate/ai-analysis', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            scenario,
            trainId: selectedTrain,
            parameters: customParameters,
          }),
        });
        
        const aiResults = await response.json();
        const mockResults: SimulationScenario = {
          id: `sim_${Date.now()}`,
          name: scenarios.find(s => s.value === scenario)?.label || scenario,
          description: scenarios.find(s => s.value === scenario)?.description || "",
          parameters: {
            train: selectedTrain,
            scenario,
            ...customParameters,
          },
          results: {
            impact: aiResults.impact,
            punctuality: aiResults.punctuality,
            efficiency: aiResults.efficiency,
            cost: aiResults.cost,
            risks: aiResults.risks,
            recommendations: aiResults.recommendations,
            aiInsights: aiResults.aiInsights,
            confidence: aiResults.confidence,
          },
        };
        
        setSimulationResults(mockResults);
        setIsSimulating(false);
        onRunSimulation(mockResults);
        return;
      } catch (error) {
        console.error('AI simulation failed, falling back to mock:', error);
      }
    }
    
    // Fallback to mock simulation
    setTimeout(() => {
      //todo: remove mock functionality
      const getScenarioResults = (scenario: string) => {
        const scenarioData: Record<string, any> = {
          train_failure: {
            impact: "critical", punctuality: 92.5, efficiency: 78, cost: 450000,
            risks: ["Service disruption during peak hours", "Passenger safety concerns", "Revenue loss"],
            recommendations: ["Deploy emergency maintenance team", "Activate backup train", "Update passenger information"]
          },
          maintenance_delay: {
            impact: "medium", punctuality: 96.2, efficiency: 88, cost: 125000,
            risks: ["Schedule delays", "Passenger inconvenience", "Operational inefficiency"],
            recommendations: ["Reschedule maintenance window", "Adjust train frequency", "Notify passengers"]
          },
          staff_shortage: {
            impact: "high", punctuality: 94.8, efficiency: 82, cost: 200000,
            risks: ["Reduced service frequency", "Operator fatigue", "Safety compliance issues"],
            recommendations: ["Call in backup staff", "Reduce service frequency", "Implement overtime shifts"]
          },
          power_outage: {
            impact: "critical", punctuality: 85.0, efficiency: 65, cost: 600000,
            risks: ["Complete service shutdown", "Passenger stranding", "Equipment damage"],
            recommendations: ["Switch to backup power", "Evacuate stations safely", "Coordinate with electricity board"]
          },
          signal_failure: {
            impact: "high", punctuality: 89.5, efficiency: 75, cost: 350000,
            risks: ["Train collision risk", "Manual operation required", "Severe delays"],
            recommendations: ["Switch to manual signaling", "Reduce train speed", "Deploy signal technicians"]
          },
          weather_disruption: {
            impact: "medium", punctuality: 91.2, efficiency: 80, cost: 180000,
            risks: ["Track flooding", "Reduced visibility", "Passenger safety"],
            recommendations: ["Reduce train speed", "Monitor weather updates", "Prepare evacuation plans"]
          },
          emergency_evacuation: {
            impact: "critical", punctuality: 70.0, efficiency: 45, cost: 800000,
            risks: ["Passenger panic", "Security threat", "Service suspension"],
            recommendations: ["Coordinate with security forces", "Evacuate systematically", "Suspend operations"]
          },
          track_obstruction: {
            impact: "high", punctuality: 88.0, efficiency: 72, cost: 280000,
            risks: ["Train derailment risk", "Service disruption", "Cleanup costs"],
            recommendations: ["Deploy track clearing team", "Reroute trains", "Inspect track integrity"]
          },
          multiple_train_failure: {
            impact: "critical", punctuality: 75.0, efficiency: 55, cost: 900000,
            risks: ["System-wide disruption", "Massive passenger inconvenience", "Revenue loss"],
            recommendations: ["Activate all backup trains", "Implement bus services", "Emergency maintenance mobilization"]
          },
          cyber_attack: {
            impact: "critical", punctuality: 60.0, efficiency: 40, cost: 1200000,
            risks: ["System compromise", "Data breach", "Complete shutdown"],
            recommendations: ["Isolate affected systems", "Switch to manual operations", "Contact cybersecurity team"]
          },
          strike_action: {
            impact: "high", punctuality: 30.0, efficiency: 25, cost: 500000,
            risks: ["Service cancellation", "Public inconvenience", "Revenue loss"],
            recommendations: ["Negotiate with unions", "Deploy management staff", "Arrange alternative transport"]
          },
          overcrowding: {
            impact: "medium", punctuality: 93.0, efficiency: 85, cost: 100000,
            risks: ["Passenger discomfort", "Platform safety", "Boarding delays"],
            recommendations: ["Increase train frequency", "Deploy crowd control", "Open additional counters"]
          },
          medical_emergency: {
            impact: "low", punctuality: 97.0, efficiency: 90, cost: 50000,
            risks: ["Passenger health", "Minor delays", "Emergency response"],
            recommendations: ["Call medical team", "Clear affected area", "Resume normal operations"]
          },
          fire_incident: {
            impact: "critical", punctuality: 65.0, efficiency: 35, cost: 1000000,
            risks: ["Life safety threat", "Property damage", "Service suspension"],
            recommendations: ["Evacuate immediately", "Call fire department", "Suspend all operations"]
          },
          vandalism: {
            impact: "medium", punctuality: 95.0, efficiency: 87, cost: 150000,
            risks: ["Equipment damage", "Safety concerns", "Repair costs"],
            recommendations: ["Increase security", "Report to authorities", "Repair damaged equipment"]
          },
          communication_failure: {
            impact: "high", punctuality: 86.0, efficiency: 70, cost: 300000,
            risks: ["Coordination issues", "Safety protocol breach", "Operational confusion"],
            recommendations: ["Switch to backup communication", "Use manual coordination", "Deploy technical team"]
          }
        };
        
        return scenarioData[scenario] || {
          impact: "medium", punctuality: 95.0, efficiency: 85, cost: 100000,
          risks: ["General operational impact", "Service disruption", "Passenger inconvenience"],
          recommendations: ["Monitor situation", "Implement contingency plan", "Update stakeholders"]
        };
      };
      
      const results = getScenarioResults(scenario);
      const mockResults: SimulationScenario = {
        id: `sim_${Date.now()}`,
        name: scenarios.find(s => s.value === scenario)?.label || scenario,
        description: scenarios.find(s => s.value === scenario)?.description || "",
        parameters: {
          train: selectedTrain,
          scenario,
          ...customParameters,
        },
        results,
      };

      setSimulationResults(mockResults);
      setIsSimulating(false);
      onRunSimulation(mockResults);
    }, 2000);
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "critical": return "bg-destructive";
      case "high": return "bg-chart-3";
      case "medium": return "bg-chart-1";
      case "low": return "bg-chart-2";
      default: return "bg-muted";
    }
  };

  return (
    <Card data-testid="card-what-if-simulator">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <div className="flex items-center gap-2">
          <Calculator className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">What-If Simulator</h3>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="train-select">Select Train</Label>
            <Select value={selectedTrain} onValueChange={setSelectedTrain}>
              <SelectTrigger data-testid="select-train">
                <SelectValue placeholder="Choose train" />
              </SelectTrigger>
              <SelectContent>
                {trains.map((train) => (
                  <SelectItem key={train} value={train}>
                    {train}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="scenario-select">Scenario</Label>
            <Select value={scenario} onValueChange={setScenario}>
              <SelectTrigger data-testid="select-scenario">
                <SelectValue placeholder="Choose scenario" />
              </SelectTrigger>
              <SelectContent>
                {scenarios.map((scenario) => (
                  <SelectItem key={scenario.value} value={scenario.value}>
                    {scenario.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {scenario && (
          <div className="p-3 bg-muted/20 rounded text-sm">
            <strong>Scenario Description:</strong>{" "}
            {scenarios.find(s => s.value === scenario)?.description}
          </div>
        )}

        <div className="space-y-2">
          <Label>Additional Parameters (Optional)</Label>
          <div className="grid grid-cols-2 gap-2">
            <Input
              placeholder="Duration (hours)"
              value={customParameters.duration || ""}
              onChange={(e) => setCustomParameters(prev => ({ ...prev, duration: e.target.value }))}
              data-testid="input-duration"
            />
            <Input
              placeholder="Severity (1-10)"
              value={customParameters.severity || ""}
              onChange={(e) => setCustomParameters(prev => ({ ...prev, severity: e.target.value }))}
              data-testid="input-severity"
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="use-ai"
              checked={useAI}
              onChange={(e) => setUseAI(e.target.checked)}
              className="rounded"
            />
            <Label htmlFor="use-ai" className="flex items-center gap-2">
              <Brain className="w-4 h-4" />
              Use AI-Enhanced Analysis
            </Label>
          </div>
          
          <Button 
            onClick={handleRunSimulation}
            disabled={!selectedTrain || !scenario || isSimulating}
            className="w-full"
            data-testid="button-run-simulation"
          >
            {isSimulating ? (
              <>
                <Clock className="w-4 h-4 mr-2 animate-spin" />
                {useAI ? 'AI Analyzing...' : 'Running Simulation...'}
              </>
            ) : (
              <>
                {useAI ? <Brain className="w-4 h-4 mr-2" /> : <Calculator className="w-4 h-4 mr-2" />}
                {useAI ? 'Run AI Analysis' : 'Run Simulation'}
              </>
            )}
          </Button>
        </div>

        {simulationResults && (
          <>
            <Separator />
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold flex items-center gap-2">
                  Simulation Results
                  {simulationResults.results.aiInsights && (
                    <Badge variant="outline" className="text-xs">
                      <Brain className="w-3 h-3 mr-1" />
                      AI-Enhanced
                    </Badge>
                  )}
                </h4>
                <div className="flex items-center gap-2">
                  {simulationResults.results.confidence && (
                    <Badge variant="secondary" className="text-xs">
                      {simulationResults.results.confidence}% Confidence
                    </Badge>
                  )}
                  <Badge 
                    className={`${getImpactColor(simulationResults.results.impact)} text-white`}
                    data-testid="badge-impact-level"
                  >
                    {simulationResults.results.impact.toUpperCase()} IMPACT
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 p-3 bg-muted/20 rounded">
                <div className="text-center">
                  <div className="text-lg font-bold text-chart-2" data-testid="text-punctuality-result">
                    {simulationResults.results.punctuality}%
                  </div>
                  <div className="text-xs text-muted-foreground">Punctuality</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-primary" data-testid="text-efficiency-result">
                    {simulationResults.results.efficiency}%
                  </div>
                  <div className="text-xs text-muted-foreground">Efficiency</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-destructive" data-testid="text-cost-result">
                    ₹{(simulationResults.results.cost / 1000).toFixed(0)}K
                  </div>
                  <div className="text-xs text-muted-foreground">Est. Cost</div>
                </div>
              </div>

              <Tabs defaultValue="analysis" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="analysis">Analysis</TabsTrigger>
                  <TabsTrigger value="ai-insights" disabled={!simulationResults.results.aiInsights}>
                    AI Insights
                  </TabsTrigger>
                  <TabsTrigger value="predictions">Predictions</TabsTrigger>
                </TabsList>
                
                <TabsContent value="analysis" className="space-y-3">
                  <div>
                    <h5 className="font-medium text-sm mb-2 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-chart-3" />
                      Identified Risks
                    </h5>
                    <ScrollArea className="h-20">
                      <ul className="space-y-1" data-testid="list-risks">
                        {simulationResults.results.risks.map((risk, index) => (
                          <li key={index} className="text-sm text-muted-foreground">
                            • {risk}
                          </li>
                        ))}
                      </ul>
                    </ScrollArea>
                  </div>

                  <div>
                    <h5 className="font-medium text-sm mb-2 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-chart-2" />
                      Recommendations
                    </h5>
                    <ScrollArea className="h-20">
                      <ul className="space-y-1" data-testid="list-recommendations">
                        {simulationResults.results.recommendations.map((rec, index) => (
                          <li key={index} className="text-sm text-muted-foreground">
                            • {rec}
                          </li>
                        ))}
                      </ul>
                    </ScrollArea>
                  </div>
                </TabsContent>
                
                <TabsContent value="ai-insights" className="space-y-3">
                  {simulationResults.results.aiInsights && (
                    <>
                      <div>
                        <h5 className="font-medium text-sm mb-2 flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-blue-500" />
                          Predicted Outcome
                        </h5>
                        <p className="text-sm text-muted-foreground p-2 bg-muted/20 rounded">
                          {simulationResults.results.aiInsights.predictedOutcome}
                        </p>
                      </div>
                      
                      <div>
                        <h5 className="font-medium text-sm mb-2 flex items-center gap-2">
                          <Target className="w-4 h-4 text-green-500" />
                          Resource Optimization
                        </h5>
                        <ScrollArea className="h-16">
                          <ul className="space-y-1">
                            {simulationResults.results.aiInsights.resourceOptimization.map((opt, index) => (
                              <li key={index} className="text-sm text-muted-foreground">
                                • {opt}
                              </li>
                            ))}
                          </ul>
                        </ScrollArea>
                      </div>
                      
                      <div>
                        <h5 className="font-medium text-sm mb-2 flex items-center gap-2">
                          <Lightbulb className="w-4 h-4 text-yellow-500" />
                          Preventive Measures
                        </h5>
                        <ScrollArea className="h-16">
                          <ul className="space-y-1">
                            {simulationResults.results.aiInsights.preventiveMeasures.map((measure, index) => (
                              <li key={index} className="text-sm text-muted-foreground">
                                • {measure}
                              </li>
                            ))}
                          </ul>
                        </ScrollArea>
                      </div>
                    </>
                  )}
                </TabsContent>
                
                <TabsContent value="predictions" className="space-y-3">
                  <div>
                    <h5 className="font-medium text-sm mb-2 flex items-center gap-2">
                      <Brain className="w-4 h-4 text-purple-500" />
                      Predictive Insights
                      {loadingInsights && <Clock className="w-3 h-3 animate-spin" />}
                    </h5>
                    <ScrollArea className="h-24">
                      <ul className="space-y-1">
                        {predictiveInsights.map((insight, index) => (
                          <li key={index} className="text-sm text-muted-foreground p-1">
                            • {insight}
                          </li>
                        ))}
                      </ul>
                    </ScrollArea>
                  </div>
                  
                  {simulationResults.results.aiInsights?.alternativeScenarios && (
                    <div>
                      <h5 className="font-medium text-sm mb-2">Alternative Scenarios</h5>
                      <ScrollArea className="h-16">
                        <ul className="space-y-1">
                          {simulationResults.results.aiInsights.alternativeScenarios.map((scenario, index) => (
                            <li key={index} className="text-sm text-muted-foreground">
                              • {scenario}
                            </li>
                          ))}
                        </ul>
                      </ScrollArea>
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}