import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

interface Train {
  number: string;
  status: string;
  clearanceStatus: string;
  mileage: number;
  location: string;
  maintenanceDue: string;
  assignedOperator: string;
  notes: string;
}

interface AddTrainDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddTrain: (train: Train) => void;
}

export default function AddTrainDialog({
  open,
  onOpenChange,
  onAddTrain,
}: AddTrainDialogProps) {
  const [formData, setFormData] = useState({
    number: "",
    status: "operational",
    clearanceStatus: "pending",
    mileage: "",
    location: "",
    maintenanceDue: "",
    assignedOperator: "",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const train = {
      number: formData.number,
      status: formData.status,
      clearanceStatus: formData.clearanceStatus,
      mileage: parseInt(formData.mileage) || 0,
      location: formData.location,
      maintenanceDue: formData.maintenanceDue,
      assignedOperator: formData.assignedOperator,
      notes: formData.notes,
    };

    onAddTrain(train);
    setFormData({
      number: "",
      status: "operational",
      clearanceStatus: "pending",
      mileage: "",
      location: "",
      maintenanceDue: "",
      assignedOperator: "",
      notes: "",
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Add New Train</DialogTitle>
          <DialogDescription>
            Add a new train to the fleet management system.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="number" className="text-right">
                Train Number
              </Label>
              <Input
                id="number"
                value={formData.number}
                onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                className="col-span-3"
                placeholder="T001"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="status" className="text-right">
                Status
              </Label>
              <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                <SelectTrigger className="col-span-3">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="operational">Operational</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                  <SelectItem value="withdrawn">Withdrawn</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="clearanceStatus" className="text-right">
                Clearance
              </Label>
              <Select value={formData.clearanceStatus} onValueChange={(value) => setFormData({ ...formData, clearanceStatus: value })}>
                <SelectTrigger className="col-span-3">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="cleared">Cleared</SelectItem>
                  <SelectItem value="expired">Expired</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="mileage" className="text-right">
                Mileage (km)
              </Label>
              <Input
                id="mileage"
                type="number"
                value={formData.mileage}
                onChange={(e) => setFormData({ ...formData, mileage: e.target.value })}
                className="col-span-3"
                placeholder="0"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="location" className="text-right">
                Location
              </Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="col-span-3"
                placeholder="Aluva Depot"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="maintenanceDue" className="text-right">
                Maintenance Due
              </Label>
              <Input
                id="maintenanceDue"
                type="date"
                value={formData.maintenanceDue}
                onChange={(e) => setFormData({ ...formData, maintenanceDue: e.target.value })}
                className="col-span-3"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="assignedOperator" className="text-right">
                Operator
              </Label>
              <Input
                id="assignedOperator"
                value={formData.assignedOperator}
                onChange={(e) => setFormData({ ...formData, assignedOperator: e.target.value })}
                className="col-span-3"
                placeholder="Optional"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="notes" className="text-right">
                Notes
              </Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="col-span-3"
                placeholder="Optional notes"
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Add Train</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}