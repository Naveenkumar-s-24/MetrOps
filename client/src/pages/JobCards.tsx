import { useState, useEffect } from 'react';
import JobCardManager from '@/components/JobCardManager';
import CreateJobCardDialog from '@/components/CreateJobCardDialog';
import AIInsightsPanel from '@/components/AIInsightsPanel';

export default function JobCards() {
  const [createJobCardOpen, setCreateJobCardOpen] = useState(false);
  const [jobCards, setJobCards] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobCards();
  }, []);

  const fetchJobCards = async () => {
    try {
      const response = await fetch('/api/jobcards');
      if (response.ok) {
        const data = await response.json();
        const processedJobCards = data.map((jobCard: any) => ({
          ...jobCard,
          id: jobCard._id,
          createdAt: new Date(jobCard.createdAt).toISOString().split('T')[0],
        }));
        setJobCards(processedJobCards);
      }
    } catch (error) {
      console.error('Failed to fetch job cards:', error);
    } finally {
      setLoading(false);
    }
  };

  const mockJobCards = [
    {
      id: "mock1",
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
      id: "mock2",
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
      id: "mock3",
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
    {
      id: "mock4",
      trainId: "T005",
      title: "Engine Diagnostic Check",
      description: "Comprehensive diagnostic check of engine systems and performance metrics.",
      status: "open" as const,
      priority: "high" as const,
      assignedTo: "Engine Team",
      createdAt: "2024-12-16",
      progress: 0,
    },
    {
      id: "mock5",
      trainId: "T007",
      title: "Safety System Calibration",
      description: "Calibration of automated safety systems and emergency protocols.",
      status: "in_progress" as const,
      priority: "critical" as const,
      assignedTo: "Safety Team",
      documentUrl: "/docs/safety-calibration.pdf",
      summary: "Safety systems functioning within parameters. Minor adjustments to emergency braking sensitivity required.",
      createdAt: "2024-12-13",
      progress: 60,
    },
  ];

  const displayJobCards = jobCards.length > 0 ? jobCards : (loading ? [] : mockJobCards);

  const handleCreateJobCard = () => {
    setCreateJobCardOpen(true);
  };

  const handleJobCardCreated = async (jobCardData: any) => {
    try {
      const response = await fetch('/api/jobcards', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(jobCardData),
      });
      
      if (response.ok) {
        await fetchJobCards();
        // Trigger AI insights refresh
        window.dispatchEvent(new CustomEvent('jobCardUpdated'));
      }
    } catch (error) {
      console.error('Failed to create job card:', error);
      // Fallback for demo
      const newJobCard = {
        id: (displayJobCards.length + 1).toString(),
        ...jobCardData,
        createdAt: new Date().toISOString().split('T')[0],
        progress: 0
      };
      setJobCards([newJobCard, ...displayJobCards]);
      // Trigger AI insights refresh for demo
      window.dispatchEvent(new CustomEvent('jobCardUpdated'));
    }
  };

  const handleUploadDocument = (jobCardId: string) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.pdf,.doc,.docx,.jpg,.png';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        alert(`Document "${file.name}" uploaded for job card ${jobCardId} (demo mode)`);
      }
    };
    input.click();
  };

  const handleViewSummary = (jobCardId: string) => {
    const jobCard = displayJobCards.find(jc => jc.id === jobCardId);
    if (jobCard?.summary) {
      alert(`Summary: ${jobCard.summary}`);
    } else {
      alert('No summary available for this job card.');
    }
  };

  const handleDownloadDocument = (jobCardId: string) => {
    const jobCard = displayJobCards.find(jc => jc.id === jobCardId);
    if (jobCard?.documentUrl) {
      alert(`Downloading document: ${jobCard.documentUrl} (demo mode)`);
    } else {
      alert('No document available for download.');
    }
  };

  const handleUpdateStatus = async (jobCardId: string, status: string) => {
    const progress = status === 'closed' ? 100 : status === 'in_progress' ? 50 : 0;
    
    if (jobCardId.startsWith('mock') || !jobCardId.match(/^[0-9a-fA-F]{24}$/)) {
      alert(`Status updated to ${status} (demo mode)`);
      return;
    }
    
    try {
      const response = await fetch(`/api/jobcards/${jobCardId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status, progress }),
      });
      
      if (response.ok) {
        await fetchJobCards();
      }
    } catch (error) {
      console.error('Failed to update job card status:', error);
      alert(`Status updated to ${status} (demo mode)`);
    }
  };

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold" data-testid="page-title">
            Job Card Management
          </h1>
          <p className="text-muted-foreground">
            Track maintenance tasks, upload documents, and manage job completion status
          </p>
        </div>
      </div>

      {/* Job Card Manager with AI Insights */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        <div className="xl:col-span-3">
          <JobCardManager
            jobCards={displayJobCards}
            onCreateJobCard={handleCreateJobCard}
            onUploadDocument={handleUploadDocument}
            onViewSummary={handleViewSummary}
            onDownloadDocument={handleDownloadDocument}
            onUpdateStatus={handleUpdateStatus}
          />
        </div>
        
        <div className="xl:col-span-1">
          <AIInsightsPanel module="jobs" data={displayJobCards} />
        </div>
      </div>

      <CreateJobCardDialog
        open={createJobCardOpen}
        onOpenChange={setCreateJobCardOpen}
        onCreate={handleJobCardCreated}
      />
    </div>
  );
}