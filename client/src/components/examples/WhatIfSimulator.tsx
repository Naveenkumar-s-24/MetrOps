import WhatIfSimulator from '../WhatIfSimulator';

export default function WhatIfSimulatorExample() {
  const handleRunSimulation = (scenario: any) => {
    console.log('Simulation completed:', scenario);
  };

  return (
    <div className="p-4">
      <WhatIfSimulator onRunSimulation={handleRunSimulation} />
    </div>
  );
}