import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface ReportTypeCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  selected?: boolean;
  onClick?: () => void;
}

export function ReportTypeCard({ title, description, icon: Icon, selected, onClick }: ReportTypeCardProps) {
  return (
    <Card
      className={`cursor-pointer transition-colors hover-elevate active-elevate-2 ${
        selected ? "border-primary" : ""
      }`}
      onClick={onClick}
      data-testid={`card-report-type-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <CardHeader className="flex flex-row items-center gap-3 space-y-0 pb-2">
        <div className={`p-2 rounded-md ${selected ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <h3 className="font-medium">{title}</h3>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
