import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';

interface AssignShiftDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trainNumber: string;
  onAssign: (shiftData: ShiftData) => void;
}

interface ShiftData {
  trainNumber: string;
  operatorName: string;
  operatorId: string;
  shiftType: 'morning' | 'afternoon' | 'evening' | 'night';
  date: Date;
  startTime: string;
  endTime: string;
}

export default function AssignShiftDialog({ open, onOpenChange, trainNumber, onAssign }: AssignShiftDialogProps) {
  const [operatorName, setOperatorName] = useState('');
  const [operatorId, setOperatorId] = useState('');
  const [shiftType, setShiftType] = useState<'morning' | 'afternoon' | 'evening' | 'night'>('morning');
  const [date, setDate] = useState<Date>(new Date());
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');

  const shiftTimes = {
    morning: { start: '06:00', end: '14:00' },
    afternoon: { start: '14:00', end: '22:00' },
    evening: { start: '18:00', end: '02:00' },
    night: { start: '22:00', end: '06:00' }
  };

  const handleShiftTypeChange = (type: 'morning' | 'afternoon' | 'evening' | 'night') => {
    setShiftType(type);
  };

  const handleAssign = () => {
    if (!operatorName || !operatorId) return;

    const shiftData: ShiftData = {
      trainNumber,
      operatorName,
      operatorId,
      shiftType,
      date,
      startTime: shiftTimes[shiftType].start,
      endTime: shiftTimes[shiftType].end
    };

    onAssign(shiftData);
    
    // Reset form
    setOperatorName('');
    setOperatorId('');
    setShiftType('morning');
    setDate(new Date());

    
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Assign Shift - Train {trainNumber}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="operatorName">Operator Name</Label>
            <Input
              id="operatorName"
              value={operatorName}
              onChange={(e) => setOperatorName(e.target.value)}
              placeholder="Enter operator name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="operatorId">Operator ID</Label>
            <Input
              id="operatorId"
              value={operatorId}
              onChange={(e) => setOperatorId(e.target.value)}
              placeholder="Enter operator ID"
            />
          </div>

          <div className="space-y-2">
            <Label>Shift Type</Label>
            <Select value={shiftType} onValueChange={handleShiftTypeChange}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="morning">Morning (6:00 - 14:00)</SelectItem>
                <SelectItem value="afternoon">Afternoon (14:00 - 22:00)</SelectItem>
                <SelectItem value="evening">Evening (18:00 - 02:00)</SelectItem>
                <SelectItem value="night">Night (22:00 - 06:00)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-full justify-start text-left">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, 'PPP') : 'Pick a date'}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(date) => date && setDate(date)}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>


        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button 
            onClick={handleAssign}
            disabled={!operatorName || !operatorId}
          >
            Assign Shift
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}