import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Eye, Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function ReportHistory() {
  const [searchQuery, setSearchQuery] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const reports = [
    { id: "1", patientName: "Amit Patel", reportType: "Complete Blood Count", date: "15/01/2024", sampleId: "LAB2024001" },
    { id: "2", patientName: "Priya Sharma", reportType: "Lipid Profile", date: "14/01/2024", sampleId: "LAB2024002" },
    { id: "3", patientName: "Rahul Verma", reportType: "Liver Function Test", date: "14/01/2024", sampleId: "LAB2024003" },
    { id: "4", patientName: "Sneha Gupta", reportType: "Thyroid Profile", date: "13/01/2024", sampleId: "LAB2024004" },
    { id: "5", patientName: "Vikram Singh", reportType: "Diabetes Panel", date: "13/01/2024", sampleId: "LAB2024005" },
  ];

  const filteredReports = reports.filter((report) =>
    report.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    report.sampleId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = (id: string) => {
    console.log("Delete report:", id);
    setDeleteId(null);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold" data-testid="text-page-title">Report History</h1>
        <p className="text-muted-foreground">View and manage all generated reports</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by patient name or sample ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search-reports"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredReports.map((report) => (
              <div
                key={report.id}
                className="flex items-center justify-between p-4 border rounded-md hover-elevate"
                data-testid={`card-report-${report.id}`}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <p className="font-medium" data-testid={`text-patient-${report.id}`}>{report.patientName}</p>
                      <p className="text-sm text-muted-foreground">{report.reportType}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-mono">{report.sampleId}</p>
                      <p className="text-xs text-muted-foreground">{report.date}</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button size="sm" variant="outline" data-testid={`button-view-${report.id}`}>
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setDeleteId(report.id)}
                    data-testid={`button-delete-${report.id}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <AlertDialog open={deleteId !== null} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Report</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this report? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-delete">Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => deleteId && handleDelete(deleteId)} data-testid="button-confirm-delete">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
