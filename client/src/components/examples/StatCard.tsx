import { StatCard } from '../StatCard';
import { FileText } from 'lucide-react';

export default function StatCardExample() {
  return (
    <div className="grid gap-4 md:grid-cols-3 p-6">
      <StatCard title="Total Reports" value={245} icon={FileText} description="+12 from last month" />
      <StatCard title="Pending Reports" value={8} icon={FileText} description="Requires review" />
      <StatCard title="This Month" value={42} icon={FileText} description="Generated this month" />
    </div>
  );
}
