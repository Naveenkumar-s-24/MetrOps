import TrainStatusCard from '../TrainStatusCard';

export default function TrainStatusCardExample() {
  return (
    <div className="p-4 space-y-4">
      <TrainStatusCard
        trainNumber="T001"
        status="operational"
        clearanceStatus="cleared"
        mileage={32450}
        location="Aluva Depot"
        maintenanceDue="2024-12-20"
        onViewDetails={() => console.log('View details for T001')}
        onAssignShift={() => console.log('Assign shift for T001')}
      />
      <TrainStatusCard
        trainNumber="T002"
        status="maintenance"
        clearanceStatus="pending"
        mileage={48200}
        location="Maintenance Bay 2"
        maintenanceDue="2024-12-18"
        onViewDetails={() => console.log('View details for T002')}
        onAssignShift={() => console.log('Assign shift for T002')}
      />
    </div>
  );
}