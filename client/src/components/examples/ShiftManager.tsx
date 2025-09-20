import { useState } from 'react';
import ShiftManager from '../ShiftManager';

export default function ShiftManagerExample() {
  const [shifts] = useState([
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
  ]);

  const handleAssignShift = () => {
    console.log('Assign new shift clicked');
  };

  const handleOptimizeShifts = () => {
    console.log('Optimize shifts clicked');
  };

  const handleViewShiftDetails = (shiftId: string) => {
    console.log(`View details for shift ${shiftId}`);
  };

  return (
    <div className="p-4">
      <ShiftManager
        shifts={shifts}
        onAssignShift={handleAssignShift}
        onOptimizeShifts={handleOptimizeShifts}
        onViewShiftDetails={handleViewShiftDetails}
      />
    </div>
  );
}