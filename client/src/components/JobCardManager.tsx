import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Progress } from "@/components/ui/progress";
import { FileText, Upload, Eye, Download } from "lucide-react";

interface JobCard {
  id: string;
  trainId: string;
  title: string;
  description: string;
  status: "open" | "in_progress" | "closed";
  priority: "low" | "medium" | "high" | "critical";
  assignedTo: string;
  documentUrl?: string;
  summary?: string;
  createdAt: string;
  progress?: number;
}

interface JobCardManagerProps {
  jobCards: JobCard[];
  onCreateJobCard: () => void;
  onUploadDocument: (jobCardId: string) => void;
  onViewSummary: (jobCardId: string) => void;
  onDownloadDocument: (jobCardId: string) => void;
  onUpdateStatus: (jobCardId: string, status: string) => void;
}

export default function JobCardManager({
  jobCards,
  onCreateJobCard,
  onUploadDocument,
  onViewSummary,
  onDownloadDocument,
  onUpdateStatus,
}: JobCardManagerProps) {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical": return "bg-destructive";
      case "high": return "bg-chart-3";
      case "medium": return "bg-chart-1";
      case "low": return "bg-chart-2";
      default: return "bg-muted";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open": return "bg-chart-3";
      case "in_progress": return "bg-primary";
      case "closed": return "bg-chart-2";
      default: return "bg-muted";
    }
  };

  const openCards = jobCards.filter(card => card.status === "open").length;
  const inProgressCards = jobCards.filter(card => card.status === "in_progress").length;
  const closedCards = jobCards.filter(card => card.status === "closed").length;

  return (
    <Card data-testid="card-job-manager">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">Job Cards</h3>
          <div className="flex gap-2">
            <Badge variant="outline" data-testid="badge-open-count">
              Open: {openCards}
            </Badge>
            <Badge variant="outline" data-testid="badge-progress-count">
              Progress: {inProgressCards}
            </Badge>
            <Badge variant="outline" data-testid="badge-closed-count">
              Closed: {closedCards}
            </Badge>
          </div>
        </div>
        <Button 
          variant="default" 
          size="sm" 
          onClick={onCreateJobCard}
          data-testid="button-create-job-card"
        >
          Create Job Card
        </Button>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-80">
          <div className="space-y-3">
            {jobCards.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground" data-testid="text-no-job-cards">
                No job cards created
              </div>
            ) : (
              jobCards.map((jobCard) => (
                <div
                  key={jobCard.id}
                  className="p-4 rounded-lg border hover-elevate"
                  data-testid={`job-card-item-${jobCard.id}`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium" data-testid={`text-job-title-${jobCard.id}`}>
                            {jobCard.title}
                          </h4>
                          <Badge 
                            className={`${getPriorityColor(jobCard.priority)} text-white text-xs`}
                            data-testid={`badge-priority-${jobCard.id}`}
                          >
                            {jobCard.priority}
                          </Badge>
                          <Badge 
                            className={`${getStatusColor(jobCard.status)} text-white text-xs`}
                            data-testid={`badge-status-${jobCard.id}`}
                          >
                            {jobCard.status.replace('_', ' ')}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground" data-testid={`text-job-description-${jobCard.id}`}>
                          {jobCard.description}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span data-testid={`text-train-id-${jobCard.id}`}>
                            Train: {jobCard.trainId}
                          </span>
                          <span data-testid={`text-assigned-to-${jobCard.id}`}>
                            Assigned: {jobCard.assignedTo}
                          </span>
                          <span data-testid={`text-created-at-${jobCard.id}`}>
                            Created: {jobCard.createdAt}
                          </span>
                        </div>
                      </div>
                    </div>

                    {jobCard.progress !== undefined && (
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-medium" data-testid={`text-progress-${jobCard.id}`}>
                            {jobCard.progress}%
                          </span>
                        </div>
                        <Progress value={jobCard.progress} className="h-2" />
                      </div>
                    )}

                    {jobCard.summary && (
                      <div className="p-2 bg-muted/20 rounded text-sm" data-testid={`text-summary-${jobCard.id}`}>
                        <strong>AI Summary:</strong> {jobCard.summary}
                      </div>
                    )}

                    <div className="flex gap-2 pt-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onUploadDocument(jobCard.id)}
                        data-testid={`button-upload-${jobCard.id}`}
                      >
                        <Upload className="w-4 h-4 mr-1" />
                        Upload
                      </Button>
                      {jobCard.documentUrl && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onDownloadDocument(jobCard.id)}
                          data-testid={`button-download-${jobCard.id}`}
                        >
                          <Download className="w-4 h-4 mr-1" />
                          Download
                        </Button>
                      )}
                      {jobCard.summary && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onViewSummary(jobCard.id)}
                          data-testid={`button-view-summary-${jobCard.id}`}
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          Summary
                        </Button>
                      )}
                      <Button
                        variant="default"
                        size="sm"
                        onClick={() => {
                          const nextStatus = jobCard.status === "open" ? "in_progress" : 
                                           jobCard.status === "in_progress" ? "closed" : "open";
                          onUpdateStatus(jobCard.id, nextStatus);
                        }}
                        data-testid={`button-update-status-${jobCard.id}`}
                      >
                        {jobCard.status === "open" ? "Start" : 
                         jobCard.status === "in_progress" ? "Complete" : "Reopen"}
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}