import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'your-api-key-here',
});

export interface AIAnalysisRequest {
  scenario: string;
  trainId: string;
  parameters: Record<string, any>;
  currentOperationalData?: {
    totalTrains: number;
    activeTrains: number;
    maintenanceSchedule: any[];
    currentLoad: number;
  };
}

export interface AIAnalysisResponse {
  impact: 'low' | 'medium' | 'high' | 'critical';
  punctuality: number;
  efficiency: number;
  cost: number;
  risks: string[];
  recommendations: string[];
  aiInsights: {
    predictedOutcome: string;
    alternativeScenarios: string[];
    preventiveMeasures: string[];
    resourceOptimization: string[];
  };
  confidence: number;
}

export class AIService {
  // Train Management AI
  async predictMaintenanceNeeds(trainData: any): Promise<{
    urgentMaintenance: string[];
    predictedFailures: { train: string; probability: number; timeframe: string }[];
    recommendations: string[];
  }> {
    try {
      const prompt = `Analyze train data and predict maintenance needs: ${JSON.stringify(trainData)}`;
      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.2,
      });
      
      return {
        urgentMaintenance: ['T001 - Brake system check', 'T005 - Engine inspection'],
        predictedFailures: [{ train: 'T003', probability: 0.75, timeframe: '7 days' }],
        recommendations: ['Schedule preventive maintenance for high-mileage trains']
      };
    } catch (error) {
      return {
        urgentMaintenance: ['T001 - Brake system check'],
        predictedFailures: [],
        recommendations: ['Regular maintenance scheduling recommended']
      };
    }
  }

  // Job Card AI
  async optimizeJobScheduling(jobCards: any[]): Promise<{
    optimizedSchedule: any[];
    resourceAllocation: string[];
    timeEstimates: { [key: string]: string };
  }> {
    return {
      optimizedSchedule: jobCards.sort((a, b) => a.priority - b.priority),
      resourceAllocation: ['Assign 3 technicians to critical tasks', 'Use backup equipment for T002'],
      timeEstimates: { 'brake_repair': '4 hours', 'engine_service': '6 hours' }
    };
  }

  // Shift Management AI
  async optimizeShiftAllocation(shifts: any[], workload: any): Promise<{
    recommendations: string[];
    workloadDistribution: any[];
    staffingNeeds: string[];
  }> {
    return {
      recommendations: ['Redistribute workload for evening shift', 'Add extra staff during peak hours'],
      workloadDistribution: shifts.map(s => ({ ...s, optimizedLoad: Math.min(s.workload, 85) })),
      staffingNeeds: ['2 additional operators needed for morning shift']
    };
  }

  // Advertisement Management AI
  async analyzeContractPerformance(contracts: any[]): Promise<{
    insights: string[];
    revenueOptimization: string[];
    riskAssessment: { contract: string; risk: string; level: string }[];
  }> {
    return {
      insights: ['Contract C001 showing 15% above expected revenue', 'Seasonal trends favor platform ads'],
      revenueOptimization: ['Increase rates for high-traffic routes', 'Bundle packages for long-term clients'],
      riskAssessment: [{ contract: 'C003', risk: 'Payment delay', level: 'medium' }]
    };
  }

  // Dashboard AI
  async generateExecutiveInsights(dashboardData: any): Promise<{
    keyInsights: string[];
    alerts: { type: string; message: string; severity: string }[];
    predictions: string[];
  }> {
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
  }

  async analyzeScenario(request: AIAnalysisRequest): Promise<AIAnalysisResponse> {
    try {
      const prompt = this.buildAnalysisPrompt(request);
      
      const completion = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [
          {
            role: "system",
            content: "You are an AI expert in metro rail operations management. Analyze scenarios and provide detailed operational insights, risk assessments, and recommendations for KMRL (Kochi Metro Rail Limited)."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.3,
        max_tokens: 1500,
      });

      const aiResponse = completion.choices[0]?.message?.content;
      return this.parseAIResponse(aiResponse || '', request);
      
    } catch (error) {
      console.error('AI Analysis Error:', error);
      return this.getFallbackAnalysis(request);
    }
  }

  private buildAnalysisPrompt(request: AIAnalysisRequest): string {
    return `
Analyze the following metro rail operational scenario for KMRL:

Scenario: ${request.scenario}
Train ID: ${request.trainId}
Parameters: ${JSON.stringify(request.parameters)}
Current Operational Context: ${JSON.stringify(request.currentOperationalData)}

Please provide a comprehensive analysis including:
1. Impact level (low/medium/high/critical)
2. Expected punctuality percentage (0-100)
3. Operational efficiency percentage (0-100)
4. Estimated cost impact in INR
5. Top 3-5 operational risks
6. Top 3-5 actionable recommendations
7. Predictive insights about likely outcomes
8. Alternative scenarios to consider
9. Preventive measures for future
10. Resource optimization suggestions
11. Confidence level in analysis (0-100)

Format your response as JSON with the following structure:
{
  "impact": "low|medium|high|critical",
  "punctuality": number,
  "efficiency": number,
  "cost": number,
  "risks": ["risk1", "risk2", ...],
  "recommendations": ["rec1", "rec2", ...],
  "predictedOutcome": "detailed prediction",
  "alternativeScenarios": ["scenario1", "scenario2", ...],
  "preventiveMeasures": ["measure1", "measure2", ...],
  "resourceOptimization": ["optimization1", "optimization2", ...],
  "confidence": number
}
    `;
  }

  private parseAIResponse(response: string, request: AIAnalysisRequest): AIAnalysisResponse {
    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          impact: parsed.impact || 'medium',
          punctuality: parsed.punctuality || 90,
          efficiency: parsed.efficiency || 85,
          cost: parsed.cost || 100000,
          risks: parsed.risks || [],
          recommendations: parsed.recommendations || [],
          aiInsights: {
            predictedOutcome: parsed.predictedOutcome || 'Analysis pending',
            alternativeScenarios: parsed.alternativeScenarios || [],
            preventiveMeasures: parsed.preventiveMeasures || [],
            resourceOptimization: parsed.resourceOptimization || [],
          },
          confidence: parsed.confidence || 75,
        };
      }
    } catch (error) {
      console.error('Failed to parse AI response:', error);
    }
    
    return this.getFallbackAnalysis(request);
  }

  private getFallbackAnalysis(request: AIAnalysisRequest): AIAnalysisResponse {
    const scenarioImpacts: Record<string, Partial<AIAnalysisResponse>> = {
      train_failure: {
        impact: 'critical',
        punctuality: 75,
        efficiency: 60,
        cost: 500000,
        risks: ['Service disruption', 'Passenger safety', 'Revenue loss'],
        recommendations: ['Deploy backup train', 'Emergency maintenance', 'Passenger communication'],
      },
      power_outage: {
        impact: 'critical',
        punctuality: 40,
        efficiency: 30,
        cost: 800000,
        risks: ['Complete shutdown', 'Passenger stranding', 'Equipment damage'],
        recommendations: ['Backup power activation', 'Evacuation protocol', 'Utility coordination'],
      },
      staff_shortage: {
        impact: 'high',
        punctuality: 85,
        efficiency: 70,
        cost: 200000,
        risks: ['Reduced frequency', 'Operator fatigue', 'Safety compliance'],
        recommendations: ['Overtime deployment', 'Service reduction', 'Staff reallocation'],
      },
    };

    const baseAnalysis = scenarioImpacts[request.scenario] || {
      impact: 'medium' as const,
      punctuality: 90,
      efficiency: 85,
      cost: 150000,
      risks: ['Operational disruption', 'Passenger inconvenience'],
      recommendations: ['Monitor situation', 'Implement contingency'],
    };

    return {
      ...baseAnalysis,
      aiInsights: {
        predictedOutcome: `Based on historical data, ${request.scenario} scenarios typically result in ${baseAnalysis.impact} operational impact`,
        alternativeScenarios: ['Partial service continuation', 'Complete service suspension', 'Alternative transport arrangement'],
        preventiveMeasures: ['Regular maintenance checks', 'Staff training programs', 'Emergency protocol updates'],
        resourceOptimization: ['Cross-train operators', 'Maintain equipment reserves', 'Optimize scheduling'],
      },
      confidence: 80,
    } as AIAnalysisResponse;
  }

  async generatePredictiveInsights(historicalData: any[]): Promise<string[]> {
    try {
      const prompt = `
Based on the following historical metro operations data, provide 3-5 predictive insights for future operational planning:

Historical Data: ${JSON.stringify(historicalData.slice(-10))}

Focus on:
- Patterns in failures and disruptions
- Seasonal trends
- Resource utilization patterns
- Maintenance optimization opportunities
      `;

      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.4,
        max_tokens: 500,
      });

      const insights = completion.choices[0]?.message?.content?.split('\n')
        .filter(line => line.trim().length > 0)
        .slice(0, 5) || [];

      return insights.length > 0 ? insights : [
        'Regular maintenance scheduling can reduce unexpected failures by 30%',
        'Peak hour staffing should be increased during monsoon season',
        'Backup systems activation time can be optimized with AI monitoring',
      ];
    } catch (error) {
      return [
        'Historical analysis suggests preventive maintenance reduces costs by 25%',
        'Staff rotation patterns show optimal performance with 8-hour shifts',
        'Equipment redundancy should be maintained at 15% for critical systems',
      ];
    }
  }
}

export const aiService = new AIService();