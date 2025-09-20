import { useState } from 'react';
import JobCardManager from '../JobCardManager';

export default function JobCardManagerExample() {
  const [jobCards, setJobCards] = useState([
    {
      id: "1",
      trainId: "T001",
      title: "Brake System Inspection",
      description: "Regular inspection of brake system components and performance testing.",
      status: "in_progress" as const,
      priority: "high" as const,
      assignedTo: "Mechanic Team A",
      documentUrl: "/docs/brake-inspection.pdf",
      summary: "Brake system showing normal wear patterns. Minor adjustments needed on rear brakes.",
      createdAt: "2024-12-15",
      progress: 75,
    },
    {
      id: "2",
      trainId: "T003",
      title: "Door Mechanism Repair",
      description: "Fix faulty door mechanism on car 2. Doors not closing properly.",
      status: "open" as const,
      priority: "critical" as const,
      assignedTo: "Mechanic Team B",
      createdAt: "2024-12-16",
      progress: 0,
    },
    {
      id: "3",
      trainId: "T002",
      title: "Air Conditioning Service",
      description: "Routine air conditioning system maintenance and filter replacement.",
      status: "closed" as const,
      priority: "medium" as const,
      assignedTo: "HVAC Team",
      documentUrl: "/docs/ac-service.pdf",
      summary: "AC system serviced successfully. All filters replaced and refrigerant levels checked.",
      createdAt: "2024-12-14",
      progress: 100,
    },
  ]);

  const handleCreateJobCard = () => {
    console.log('Create new job card clicked');
  };

  const handleUploadDocument = (jobCardId: string) => {
    console.log(`Upload document for job card ${jobCardId}`);
  };

  const handleViewSummary = (jobCardId: string) => {
    console.log(`View summary for job card ${jobCardId}`);
  };

  const handleDownloadDocument = (jobCardId: string) => {
    console.log(`Download document for job card ${jobCardId}`);
  };

  const handleUpdateStatus = (jobCardId: string, status: string) => {
    setJobCards(prev => prev.map(card => 
      card.id === jobCardId ? { ...card, status: status as any } : card
    ));
    console.log(`Updated job card ${jobCardId} status to ${status}`);
  };

  return (
    <div className="p-4">
      <JobCardManager
        jobCards={jobCards}
        onCreateJobCard={handleCreateJobCard}
        onUploadDocument={handleUploadDocument}
        onViewSummary={handleViewSummary}
        onDownloadDocument={handleDownloadDocument}
        onUpdateStatus={handleUpdateStatus}
      />
    </div>
  );
}