import WhatIfSimulator from '@/components/WhatIfSimulator';

export default function Simulator() {
  const handleRunSimulation = (scenario: any) => {
    console.log('Simulation completed:', scenario);
  };

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold" data-testid="page-title">
            What-If Scenario Simulator
          </h1>
          <p className="text-muted-foreground">
            Test operational scenarios and predict impacts before implementation
          </p>
        </div>
      </div>

      {/* What-If Simulator */}
      <div className="max-w-2xl">
        <WhatIfSimulator onRunSimulation={handleRunSimulation} />
      </div>

      {/* Additional Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div className="p-6 bg-muted/20 rounded-lg">
          <h3 className="font-semibold mb-3">Simulation Capabilities</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• Train failure impact analysis</li>
            <li>• Maintenance delay scenarios</li>
            <li>• Staff shortage simulations</li>
            <li>• Clearance expiry effects</li>
            <li>• Peak demand handling</li>
          </ul>
        </div>
        
        <div className="p-6 bg-muted/20 rounded-lg">
          <h3 className="font-semibold mb-3">Key Metrics Analyzed</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• Punctuality impact percentage</li>
            <li>• Operational efficiency scores</li>
            <li>• Estimated cost implications</li>
            <li>• Risk assessment levels</li>
            <li>• Automated recommendations</li>
          </ul>
        </div>
      </div>
    </div>
  );
}