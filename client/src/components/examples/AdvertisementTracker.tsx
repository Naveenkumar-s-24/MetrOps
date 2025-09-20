import AdvertisementTracker from '../AdvertisementTracker';

export default function AdvertisementTrackerExample() {
  const contracts = [
    {
      id: "1",
      companyName: "Nippon Paints",
      contractAmount: 1500000, // 15 lakhs
      trainCount: 10,
      duration: 30,
      startDate: "2024-12-01",
      endDate: "2024-12-31",
      status: "active" as const,
      trainsAssigned: ["T001", "T002", "T003", "T004", "T005", "T006", "T007", "T008"],
      daysRemaining: 15,
      progressPercentage: 50,
    },
    {
      id: "2",
      companyName: "Asian Paints",
      contractAmount: 2000000, // 20 lakhs
      trainCount: 20,
      duration: 30,
      startDate: "2024-12-10",
      endDate: "2025-01-09",
      status: "active" as const,
      trainsAssigned: ["T009", "T010", "T011", "T012", "T013"],
      daysRemaining: 25,
      progressPercentage: 17,
    },
    {
      id: "3",
      companyName: "Coca-Cola",
      contractAmount: 1200000, // 12 lakhs
      trainCount: 8,
      duration: 60,
      startDate: "2024-11-01",
      endDate: "2024-12-31",
      status: "completed" as const,
      trainsAssigned: ["T015", "T016", "T017", "T018", "T019", "T020", "T021", "T022"],
      daysRemaining: 0,
      progressPercentage: 100,
    },
  ];

  const handleCreateContract = () => {
    console.log('Create new contract clicked');
  };

  const handleViewContract = (contractId: string) => {
    console.log(`View contract ${contractId}`);
  };

  const handleAssignTrains = (contractId: string) => {
    console.log(`Assign trains to contract ${contractId}`);
  };

  return (
    <div className="p-4">
      <AdvertisementTracker
        contracts={contracts}
        totalTrains={25}
        onCreateContract={handleCreateContract}
        onViewContract={handleViewContract}
        onAssignTrains={handleAssignTrains}
      />
    </div>
  );
}