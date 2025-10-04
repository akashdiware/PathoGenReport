import { FileText, Plus, Clock, CheckCircle } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";

export default function Dashboard() {
  const recentReports = [
    { id: "1", patientName: "Amit Patel", reportType: "Complete Blood Count", date: "2024-01-15", status: "Completed" },
    { id: "2", patientName: "Priya Sharma", reportType: "Lipid Profile", date: "2024-01-14", status: "Completed" },
    { id: "3", patientName: "Rahul Verma", reportType: "Liver Function Test", date: "2024-01-14", status: "Pending" },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold" data-testid="text-page-title">Dashboard</h1>
          <p className="text-muted-foreground">Overview of your pathology laboratory</p>
        </div>
        <Link href="/new-report">
          <Button data-testid="button-create-new-report">
            <Plus className="h-4 w-4 mr-2" />
            New Report
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard title="Total Reports" value={245} icon={FileText} description="+12 from last month" />
        <StatCard title="Pending" value={8} icon={Clock} description="Awaiting completion" />
        <StatCard title="Completed Today" value={15} icon={CheckCircle} description="Reports finalized" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Reports</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentReports.map((report) => (
              <div
                key={report.id}
                className="flex items-center justify-between p-3 border rounded-md hover-elevate"
                data-testid={`card-recent-report-${report.id}`}
              >
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium" data-testid={`text-patient-${report.id}`}>{report.patientName}</p>
                    <p className="text-sm text-muted-foreground">{report.reportType}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm">{report.date}</p>
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      report.status === "Completed"
                        ? "bg-chart-2/20 text-chart-2"
                        : "bg-chart-3/20 text-chart-3"
                    }`}
                  >
                    {report.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
