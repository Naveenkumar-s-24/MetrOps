import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface ManageShiftDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  shift: any;
  onUpdate: (shiftData: any) => void;
}

export default function ManageShiftDialog({ open, onOpenChange, shift, onUpdate }: ManageShiftDialogProps) {
  const [operatorName, setOperatorName] = useState('');
  const [operatorId, setOperatorId] = useState('');
  const [shiftType, setShiftType] = useState<'morning' | 'afternoon' | 'evening' | 'night'>('morning');

  const shiftTimes = {
    morning: { start: '06:00', end: '14:00' },
    afternoon: { start: '14:00', end: '22:00' },
    evening: { start: '18:00', end: '02:00' },
    night: { start: '22:00', end: '06:00' }
  };

  useEffect(() => {
    if (shift) {
      setOperatorName(shift.operatorName || '');
      setOperatorId(shift.operatorId || '');
      setShiftType(shift.shiftType || 'morning');
    }
  }, [shift]);

  const handleUpdate = () => {
    if (!operatorName || !operatorId) return;

    const updatedShift = {
      ...shift,
      operatorName,
      operatorId,
      shiftType,
      startTime: shiftTimes[shiftType].start,
      endTime: shiftTimes[shiftType].end
    };

    onUpdate(updatedShift);
    onOpenChange(false);
  };

  if (!shift) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Manage Shift - Train {shift.trainNumber}</DialogTitle>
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
            <Select value={shiftType} onValueChange={(value: 'morning' | 'afternoon' | 'evening' | 'night') => setShiftType(value)}>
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

          <div className="p-3 bg-muted/20 rounded">
            <div className="text-sm font-medium">Current Assignment:</div>
            <div className="text-sm text-muted-foreground">
              {shiftTimes[shiftType].start} - {shiftTimes[shiftType].end}
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button 
            onClick={handleUpdate}
            disabled={!operatorName || !operatorId}
          >
            Update Shift
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}