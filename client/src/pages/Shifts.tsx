import { useState, useEffect } from 'react';
import ShiftManager from '@/components/ShiftManager';
import AssignShiftDialog from '@/components/AssignShiftDialog';
import ManageShiftDialog from '@/components/ManageShiftDialog';
import { useShifts } from '@/contexts/ShiftContext';
import AIInsightsPanel from '@/components/AIInsightsPanel';

export default function Shifts() {
  const [manageShiftOpen, setManageShiftOpen] = useState(false);
  const [selectedShift, setSelectedShift] = useState(null);
  const { shifts, updateShift } = useShifts();
  console.log('Current shifts in Shifts page:', shifts);
  
  const additionalShifts = [
    {
      id: "1",
      trainNumber: "T001",
      operatorName: "Rajesh Kumar",
      operatorId: "OP001",
      shiftType: "morning" as const,
      startTime: "06:00",
      endTime: "14:00",
      status: "active" as const,
      workload: 95,
    },
    {
      id: "2",
      trainNumber: "T002",
      operatorName: "Priya Menon",
      operatorId: "OP002",
      shiftType: "afternoon" as const,
      startTime: "14:00",
      endTime: "22:00",
      status: "scheduled" as const,
      workload: 85,
    },
    {
      id: "3",
      trainNumber: "T003",
      operatorName: "Anil Nair",
      operatorId: "OP003",
      shiftType: "night" as const,
      startTime: "22:00",
      endTime: "06:00",
      status: "scheduled" as const,
      workload: 120,
    },
    {
      id: "4",
      trainNumber: "T004",
      operatorName: "Deepika Sharma",
      operatorId: "OP004",
      shiftType: "morning" as const,
      startTime: "06:00",
      endTime: "14:00",
      status: "completed" as const,
      workload: 100,
    },
    {
      id: "5",
      trainNumber: "T006",
      operatorName: "Arjun Das",
      operatorId: "OP005",
      shiftType: "evening" as const,
      startTime: "16:00",
      endTime: "00:00",
      status: "active" as const,
      workload: 90,
    },
    {
      id: "6",
      trainNumber: "T007",
      operatorName: "Kavya Nair",
      operatorId: "OP006",
      shiftType: "afternoon" as const,
      startTime: "14:00",
      endTime: "22:00",
      status: "scheduled" as const,
      workload: 75,
    },
  ];



  const handleManageShift = (shiftId: string) => {
    const shift = allShifts.find(s => (s._id || s.id) === shiftId);
    setSelectedShift(shift);
    setManageShiftOpen(true);
  };

  const handleShiftUpdated = async (updatedShift: any) => {
    try {
      // If it's a database shift (has _id), update via API
      if (updatedShift._id) {
        const response = await fetch(`/api/shifts/${updatedShift._id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(updatedShift),
        });
        
        if (response.ok) {
          updateShift(updatedShift);
          alert('Shift updated successfully!');
        }
      } else {
        // Mock shift - just show alert
        alert(`Shift updated for ${updatedShift.operatorName} on train ${updatedShift.trainNumber} (demo mode)`);
      }
    } catch (error) {
      console.error('Failed to update shift:', error);
      alert(`Shift updated for ${updatedShift.operatorName} on train ${updatedShift.trainNumber} (demo mode)`);
    }
  };



  const allShifts = [...shifts, ...additionalShifts];
  console.log('All shifts to display:', allShifts);



  const handleViewShiftDetails = (shiftId: string) => {
    const shift = allShifts.find(s => (s._id || s.id) === shiftId);
    if (shift) {
      alert(`Shift Details:\nTrain: ${shift.trainNumber}\nOperator: ${shift.operatorName} (${shift.operatorId})\nShift: ${shift.shiftType} (${shift.startTime} - ${shift.endTime})\nStatus: ${shift.status}\nWorkload: ${shift.workload}%`);
    }
  };

  const handleClearAllShifts = async () => {
    if (confirm('Are you sure you want to clear all shifts?')) {
      try {
        const response = await fetch('/api/shifts/clear', {
          method: 'DELETE',
        });
        if (response.ok) {
          window.location.reload();
        }
      } catch (error) {
        console.error('Failed to clear shifts:', error);
        alert('Shifts cleared (demo mode)');
      }
    }
  };

  const handleExportShifts = () => {
    const csvContent = "data:text/csv;charset=utf-8," + 
      "Train,Operator,ID,Shift Type,Start Time,End Time,Status,Workload\n" +
      allShifts.map(shift => 
        `${shift.trainNumber},${shift.operatorName},${shift.operatorId},${shift.shiftType},${shift.startTime},${shift.endTime},${shift.status},${shift.workload}%`
      ).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "shifts_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold" data-testid="page-title">
            Shift Management
          </h1>
          <p className="text-muted-foreground">
            Automated workload distribution and shift optimization for optimal efficiency
          </p>
        </div>
      </div>

      {/* Shift Manager with AI Insights */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        <div className="xl:col-span-3">
          <ShiftManager
            shifts={allShifts}
            onManageShift={handleManageShift}
            onViewShiftDetails={handleViewShiftDetails}
          />
        </div>
        
        <div className="xl:col-span-1">
          <AIInsightsPanel module="shifts" data={{ shifts: allShifts, workload: allShifts.reduce((sum, s) => sum + s.workload, 0) / allShifts.length }} />
        </div>
      </div>

      <ManageShiftDialog
        open={manageShiftOpen}
        onOpenChange={setManageShiftOpen}
        shift={selectedShift}
        onUpdate={handleShiftUpdated}
      />
    </div>
  );
}