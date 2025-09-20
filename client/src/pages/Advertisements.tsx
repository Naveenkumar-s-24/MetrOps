import { useState, useEffect } from 'react';
import AdvertisementTracker from '@/components/AdvertisementTracker';
import ViewContractDialog from '@/components/ViewContractDialog';
import AssignTrainsDialog from '@/components/AssignTrainsDialog';
import CreateContractDialog from '@/components/CreateContractDialog';
import AIInsightsPanel from '@/components/AIInsightsPanel';

export default function Advertisements() {
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [assignDialogOpen, setAssignDialogOpen] = useState(false);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [selectedContract, setSelectedContract] = useState<any>(null);
  const [contracts, setContracts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch contracts from API
  useEffect(() => {
    fetchContracts();
  }, []);

  const fetchContracts = async () => {
    try {
      const response = await fetch('/api/contracts');
      if (response.ok) {
        const data = await response.json();
        const processedContracts = data.map((contract: any) => ({
          ...contract,
          id: contract._id,
          daysRemaining: Math.max(0, Math.ceil((new Date(contract.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))),
          progressPercentage: Math.min(100, Math.max(0, 100 - (Math.ceil((new Date(contract.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)) / contract.duration * 100))),
        }));
        setContracts(processedContracts);
      }
    } catch (error) {
      console.error('Failed to fetch contracts:', error);
    } finally {
      setLoading(false);
    }
  };

  // Mock data fallback if no contracts in DB
  const mockContracts = [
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
    {
      id: "4",
      companyName: "Samsung Electronics",
      contractAmount: 1800000, // 18 lakhs
      trainCount: 15,
      duration: 45,
      startDate: "2024-12-15",
      endDate: "2025-01-29",
      status: "active" as const,
      trainsAssigned: ["T023", "T024", "T025"],
      daysRemaining: 45,
      progressPercentage: 8,
    },
    {
      id: "5",
      companyName: "Kerala Tourism",
      contractAmount: 800000, // 8 lakhs
      trainCount: 6,
      duration: 90,
      startDate: "2024-11-15",
      endDate: "2025-02-13",
      status: "active" as const,
      trainsAssigned: ["T014", "T026", "T027", "T028", "T029", "T030"],
      daysRemaining: 60,
      progressPercentage: 33,
    },
  ];

  // Use mock data if no contracts loaded from API
  const displayContracts = contracts.length > 0 ? contracts : (loading ? [] : mockContracts);

  const handleCreateContract = () => {
    setCreateDialogOpen(true);
  };

  const handleCreateNewContract = async (contractData: any) => {
    try {
      const response = await fetch('/api/contracts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contractData),
      });
      
      if (response.ok) {
        await fetchContracts(); // Refresh the list
      }
    } catch (error) {
      console.error('Failed to create contract:', error);
    }
  };

  const handleViewContract = (contractId: string) => {
    const contract = displayContracts.find(c => c.id === contractId);
    setSelectedContract(contract);
    setViewDialogOpen(true);
  };

  const handleAssignTrains = (contractId: string) => {
    const contract = displayContracts.find(c => c.id === contractId);
    setSelectedContract(contract);
    setAssignDialogOpen(true);
  };

  const handleTrainAssignment = async (contractId: string, trainIds: string[]) => {
    try {
      const contract = displayContracts.find(c => c.id === contractId);
      if (contract) {
        const updatedContract = {
          ...contract,
          trainsAssigned: [...contract.trainsAssigned, ...trainIds]
        };
        
        const response = await fetch(`/api/contracts/${contractId}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(updatedContract),
        });
        
        if (response.ok) {
          await fetchContracts(); // Refresh the list
        }
      }
    } catch (error) {
      console.error('Failed to assign trains:', error);
    }
  };

  const getAllTrains = () => {
    const allTrains = [];
    for (let i = 1; i <= 30; i++) {
      allTrains.push(`T${i.toString().padStart(3, '0')}`);
    }
    return allTrains;
  };

  const getAvailableTrains = () => {
    const allTrains = getAllTrains();
    const assignedTrains = displayContracts
      .filter(c => c.status === 'active')
      .flatMap(c => c.trainsAssigned);
    return allTrains.filter(train => !assignedTrains.includes(train));
  };

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold" data-testid="page-title">
            Advertisement Management
          </h1>
          <p className="text-muted-foreground">
            Track branding contracts, train assignments, and revenue optimization
          </p>
        </div>
      </div>

      {/* Advertisement Tracker with AI Insights */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        <div className="xl:col-span-3">
          <AdvertisementTracker
            contracts={displayContracts}
            totalTrains={30}
            onCreateContract={handleCreateContract}
            onViewContract={handleViewContract}
            onAssignTrains={handleAssignTrains}
          />
        </div>
        
        <div className="xl:col-span-1">
          <AIInsightsPanel module="contracts" data={displayContracts} />
        </div>
      </div>

      <ViewContractDialog
        open={viewDialogOpen}
        onOpenChange={setViewDialogOpen}
        contract={selectedContract}
      />

      <AssignTrainsDialog
        open={assignDialogOpen}
        onOpenChange={setAssignDialogOpen}
        contract={selectedContract}
        availableTrains={getAvailableTrains()}
        onAssignTrains={handleTrainAssignment}
      />

      <CreateContractDialog
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
        onCreateContract={handleCreateNewContract}
      />
    </div>
  );
}