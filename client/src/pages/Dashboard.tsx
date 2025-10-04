import { useState, useEffect } from "react";
import { FileText, Plus, Clock, CheckCircle } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { clientStorage } from "@/lib/clientStorage";

export default function Dashboard() {
  const [recentReports, setRecentReports] = useState<any[]>([]);
  const [stats, setStats] = useState({ total: 0, today: 0, thisMonth: 0 });

  useEffect(() => {
    const reports = clientStorage.getReports();
    setRecentReports(reports.slice(0, 5));
    setStats(clientStorage.getStats());
  }, []);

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
        <StatCard 
          title="Total Reports" 
          value={stats.total} 
          icon={FileText} 
          description="All time reports" 
        />
        <StatCard 
          title="This Month" 
          value={stats.thisMonth} 
          icon={Clock} 
          description="Reports this month" 
        />
        <StatCard 
          title="Today" 
          value={stats.today} 
          icon={CheckCircle} 
          description="Reports generated today" 
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Reports</CardTitle>
        </CardHeader>
        <CardContent>
          {recentReports.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <FileText className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>No reports yet. Create your first report to get started.</p>
            </div>
          ) : (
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
                    <p className="text-sm">{new Date(report.createdAt).toLocaleDateString('en-IN')}</p>
                    <span className="text-xs px-2 py-1 rounded-full bg-chart-2/20 text-chart-2">
                      Completed
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
