import { useState, useEffect } from 'react';
import TrainStatusCard from '@/components/TrainStatusCard';
import AssignShiftDialog from '@/components/AssignShiftDialog';
import TrainDetailsDialog from '@/components/TrainDetailsDialog';
import AddTrainDialog from '@/components/AddTrainDialog';
import { useShifts } from '@/contexts/ShiftContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, Download, Plus } from 'lucide-react';
import AIInsightsPanel from '@/components/AIInsightsPanel';

export default function TrainStatus() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [clearanceFilter, setClearanceFilter] = useState('all');
  const [assignShiftOpen, setAssignShiftOpen] = useState(false);
  const [addTrainOpen, setAddTrainOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [selectedTrain, setSelectedTrain] = useState('');
  const [selectedTrainData, setSelectedTrainData] = useState<any>(null);
  const [trains, setTrains] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { shifts, addShift } = useShifts();

  // Fetch trains from API
  useEffect(() => {
    fetchTrains();
  }, []);

  const fetchTrains = async () => {
    try {
      const response = await fetch('/api/trains');
      if (response.ok) {
        const data = await response.json();
        const processedTrains = data.map((train: any) => ({
          ...train,
          id: train._id,
          maintenanceDue: new Date(train.maintenanceDue).toISOString().split('T')[0],
        }));
        setTrains(processedTrains);
      }
    } catch (error) {
      console.error('Failed to fetch trains:', error);
    } finally {
      setLoading(false);
    }
  };

  // Mock data fallback if no trains in DB
  const mockTrains = [
    { id: "mock1", number: "T001", status: "operational" as const, clearanceStatus: "cleared" as const, mileage: 32450, location: "Aluva Depot", maintenanceDue: "2024-12-20" },
    { id: "mock2", number: "T002", status: "maintenance" as const, clearanceStatus: "pending" as const, mileage: 48200, location: "Maintenance Bay 2", maintenanceDue: "2024-12-18" },
    { id: "mock3", number: "T003", status: "operational" as const, clearanceStatus: "expired" as const, mileage: 51200, location: "Kaloor Station", maintenanceDue: "2024-12-16" },
    { id: "mock4", number: "T004", status: "operational" as const, clearanceStatus: "cleared" as const, mileage: 28900, location: "Edappally Depot", maintenanceDue: "2024-12-25" },
    { id: "mock5", number: "T005", status: "withdrawn" as const, clearanceStatus: "expired" as const, mileage: 62100, location: "Maintenance Bay 1", maintenanceDue: "2024-12-15" },
    { id: "mock6", number: "T006", status: "operational" as const, clearanceStatus: "cleared" as const, mileage: 35750, location: "Muttom Station", maintenanceDue: "2024-12-22" },
    { id: "mock7", number: "T007", status: "operational" as const, clearanceStatus: "cleared" as const, mileage: 41200, location: "JLN Stadium", maintenanceDue: "2024-12-24" },
    { id: "mock8", number: "T008", status: "maintenance" as const, clearanceStatus: "pending" as const, mileage: 55300, location: "Maintenance Bay 3", maintenanceDue: "2024-12-17" },
    { id: "mock9", number: "T009", status: "operational" as const, clearanceStatus: "cleared" as const, mileage: 38900, location: "Palarivattom", maintenanceDue: "2024-12-26" },
    { id: "mock10", number: "T010", status: "operational" as const, clearanceStatus: "pending" as const, mileage: 44100, location: "Edapally", maintenanceDue: "2024-12-21" },
  ];

  // Use mock data if no trains loaded from API
  const displayTrains = trains.length > 0 ? trains : (loading ? [] : mockTrains);

  const filteredTrains = displayTrains.filter(train => {
    const matchesSearch = train.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         train.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || train.status === statusFilter;
    const matchesClearance = clearanceFilter === 'all' || train.clearanceStatus === clearanceFilter;
    return matchesSearch && matchesStatus && matchesClearance;
  });

  const statusCounts = {
    operational: displayTrains.filter(t => t.status === 'operational').length,
    maintenance: displayTrains.filter(t => t.status === 'maintenance').length,
    withdrawn: displayTrains.filter(t => t.status === 'withdrawn').length,
  };

  const clearanceCounts = {
    cleared: displayTrains.filter(t => t.clearanceStatus === 'cleared').length,
    pending: displayTrains.filter(t => t.clearanceStatus === 'pending').length,
    expired: displayTrains.filter(t => t.clearanceStatus === 'expired').length,
  };



  const handleAssignShift = (trainNumber: string) => {
    setSelectedTrain(trainNumber);
    setAssignShiftOpen(true);
  };

  const handleShiftAssigned = (shiftData: any) => {
    addShift(shiftData);
    console.log('Shift added to context:', shiftData);
    alert(`Shift assigned to ${shiftData.operatorName} for train ${shiftData.trainNumber}`);
    setAssignShiftOpen(false); // Close the dialog
  };

  const handleExportData = () => {
    const csvContent = "data:text/csv;charset=utf-8," + 
      "Train Number,Status,Clearance,Mileage,Location,Maintenance Due\n" +
      displayTrains.map(train => 
        `${train.number},${train.status},${train.clearanceStatus},${train.mileage},${train.location},${train.maintenanceDue}`
      ).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "train_status_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleAddTrain = () => {
    setAddTrainOpen(true);
  };

  const handleCreateTrain = async (trainData: any) => {
    try {
      const response = await fetch('/api/trains', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(trainData),
      });
      
      if (response.ok) {
        await fetchTrains(); // Refresh the list
      }
    } catch (error) {
      console.error('Failed to create train:', error);
    }
  };

  const handleStatusChange = async (trainId: string, newStatus: string) => {
    if (trainId.startsWith('mock')) {
      // Handle mock data updates locally
      const updatedMockTrains = mockTrains.map(train => 
        train.id === trainId ? { ...train, status: newStatus as any } : train
      );
      // For demo purposes, just show alert
      alert(`Status updated to ${newStatus} for train (demo mode)`);
      return;
    }
    
    try {
      const response = await fetch(`/api/trains/${trainId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });
      
      if (response.ok) {
        await fetchTrains(); // Refresh the list
      }
    } catch (error) {
      console.error('Failed to update train status:', error);
    }
  };

  const handleClearanceChange = async (trainId: string, newClearanceStatus: string) => {
    if (trainId.startsWith('mock')) {
      // Handle mock data updates locally
      const updatedMockTrains = mockTrains.map(train => 
        train.id === trainId ? { ...train, clearanceStatus: newClearanceStatus as any } : train
      );
      // For demo purposes, just show alert
      alert(`Clearance updated to ${newClearanceStatus} for train (demo mode)`);
      return;
    }
    
    try {
      const response = await fetch(`/api/trains/${trainId}/clearance`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ clearanceStatus: newClearanceStatus }),
      });
      
      if (response.ok) {
        await fetchTrains(); // Refresh the list
      }
    } catch (error) {
      console.error('Failed to update clearance status:', error);
    }
  };

  const handleViewDetails = (train: any) => {
    setSelectedTrainData(train);
    setDetailsOpen(true);
  };

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold" data-testid="page-title">
            Train Status Management
          </h1>
          <p className="text-muted-foreground">
            Monitor and manage individual train statuses, clearances, and assignments
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={handleExportData}
            data-testid="button-export"
          >
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button 
            onClick={handleAddTrain}
            data-testid="button-add-train"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Train
          </Button>
        </div>
      </div>

      {/* Status Summary */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        <div className="text-center p-3 bg-muted/20 rounded-lg">
          <div className="text-2xl font-bold text-primary" data-testid="text-total-trains">
            {displayTrains.length}
          </div>
          <div className="text-sm text-muted-foreground">Total</div>
        </div>
        <div className="text-center p-3 bg-muted/20 rounded-lg">
          <div className="text-2xl font-bold text-chart-2" data-testid="text-operational-trains">
            {statusCounts.operational}
          </div>
          <div className="text-sm text-muted-foreground">Operational</div>
        </div>
        <div className="text-center p-3 bg-muted/20 rounded-lg">
          <div className="text-2xl font-bold text-chart-3" data-testid="text-maintenance-trains">
            {statusCounts.maintenance}
          </div>
          <div className="text-sm text-muted-foreground">Maintenance</div>
        </div>
        <div className="text-center p-3 bg-muted/20 rounded-lg">
          <div className="text-2xl font-bold text-chart-2" data-testid="text-cleared-trains">
            {clearanceCounts.cleared}
          </div>
          <div className="text-sm text-muted-foreground">Cleared</div>
        </div>
        <div className="text-center p-3 bg-muted/20 rounded-lg">
          <div className="text-2xl font-bold text-chart-3" data-testid="text-pending-trains">
            {clearanceCounts.pending}
          </div>
          <div className="text-sm text-muted-foreground">Pending</div>
        </div>
        <div className="text-center p-3 bg-muted/20 rounded-lg">
          <div className="text-2xl font-bold text-destructive" data-testid="text-expired-trains">
            {clearanceCounts.expired}
          </div>
          <div className="text-sm text-muted-foreground">Expired</div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div className="flex gap-2 flex-wrap">
          <Badge variant="outline" data-testid="badge-results-count">
            {filteredTrains.length} trains found
          </Badge>
        </div>
        
        <div className="flex gap-2 flex-wrap">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search trains or locations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-64"
              data-testid="input-search"
            />
          </div>
          
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40" data-testid="select-status-filter">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="operational">Operational</SelectItem>
              <SelectItem value="maintenance">Maintenance</SelectItem>
              <SelectItem value="withdrawn">Withdrawn</SelectItem>
            </SelectContent>
          </Select>

          <Select value={clearanceFilter} onValueChange={setClearanceFilter}>
            <SelectTrigger className="w-40" data-testid="select-clearance-filter">
              <SelectValue placeholder="Clearance" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Clearance</SelectItem>
              <SelectItem value="cleared">Cleared</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="expired">Expired</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Train Grid with AI Insights */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        <div className="xl:col-span-3">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTrains.map((train) => (
              <TrainStatusCard
                key={train.number}
                trainNumber={train.number}
                status={train.status}
                clearanceStatus={train.clearanceStatus}
                mileage={train.mileage}
                location={train.location}
                maintenanceDue={train.maintenanceDue}
                onAssignShift={() => handleAssignShift(train.number)}
                isAssigned={shifts.some(s => s.trainNumber === train.number)}
                onStatusChange={(newStatus) => handleStatusChange(train.id || train._id, newStatus)}
                onClearanceChange={(newClearanceStatus) => handleClearanceChange(train.id || train._id, newClearanceStatus)}
                onViewDetails={() => handleViewDetails(train)}
              />
            ))}
          </div>
        </div>
        
        <div className="xl:col-span-1">
          <AIInsightsPanel module="trains" data={displayTrains} />
        </div>
      </div>

      {filteredTrains.length === 0 && (
        <div className="text-center py-12">
          <div className="text-muted-foreground text-lg" data-testid="text-no-results">
            No trains found matching your criteria
          </div>
          <Button 
            variant="outline" 
            className="mt-4"
            onClick={() => {
              setSearchTerm('');
              setStatusFilter('all');
              setClearanceFilter('all');
            }}
            data-testid="button-clear-filters"
          >
            Clear Filters
          </Button>
        </div>
      )}

      <AssignShiftDialog
        open={assignShiftOpen}
        onOpenChange={setAssignShiftOpen}
        trainNumber={selectedTrain}
        onAssign={handleShiftAssigned}
      />

      <AddTrainDialog
        open={addTrainOpen}
        onOpenChange={setAddTrainOpen}
        onAddTrain={handleCreateTrain}
      />

      <TrainDetailsDialog
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
        train={selectedTrainData}
      />
    </div>
  );
}