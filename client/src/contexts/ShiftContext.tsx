import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Shift {
  id: string;
  trainNumber: string;
  operatorName: string;
  operatorId: string;
  shiftType: 'morning' | 'afternoon' | 'evening' | 'night';
  startTime: string;
  endTime: string;
  status: 'scheduled' | 'active' | 'completed' | 'cancelled';
  workload: number;
}

interface ShiftContextType {
  shifts: Shift[];
  addShift: (shiftData: any) => void;
  updateShift: (shiftData: any) => void;
}

const ShiftContext = createContext<ShiftContextType | undefined>(undefined);

export function ShiftProvider({ children }: { children: ReactNode }) {
  const [shifts, setShifts] = useState<Shift[]>([
    {
      id: "1",
      trainNumber: "T001",
      operatorName: "Rajesh Kumar",
      operatorId: "OP001",
      shiftType: "morning",
      startTime: "06:00",
      endTime: "14:00",
      status: "active",
      workload: 95,
    },
    {
      id: "2",
      trainNumber: "T002",
      operatorName: "Priya Menon",
      operatorId: "OP002",
      shiftType: "afternoon",
      startTime: "14:00",
      endTime: "22:00",
      status: "scheduled",
      workload: 85,
    },
  ]);

  const addShift = async (shiftData: any) => {
    try {
      const response = await fetch('/api/shifts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(shiftData)
      });
      const newShift = await response.json();
      setShifts(prev => [...prev, newShift]);
    } catch (error) {
      console.error('Failed to add shift:', error);
    }
  };

  const updateShift = async (shiftData: any) => {
    try {
      const shiftId = shiftData._id || shiftData.id;
      const response = await fetch(`/api/shifts/${shiftId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(shiftData)
      });
      const updatedShift = await response.json();
      setShifts(prev => prev.map(s => (s._id || s.id) === (updatedShift._id || updatedShift.id) ? updatedShift : s));
    } catch (error) {
      console.error('Failed to update shift:', error);
    }
  };

  React.useEffect(() => {
    fetch('/api/shifts')
      .then(res => res.json())
      .then(setShifts)
      .catch(console.error);
  }, []);

  return (
    <ShiftContext.Provider value={{ shifts, addShift, updateShift }}>
      {children}
    </ShiftContext.Provider>
  );
}

export function useShifts() {
  const context = useContext(ShiftContext);
  if (!context) {
    throw new Error('useShifts must be used within ShiftProvider');
  }
  return context;
}