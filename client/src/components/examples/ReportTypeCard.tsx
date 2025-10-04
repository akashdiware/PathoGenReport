import { ReportTypeCard } from '../ReportTypeCard';
import { Droplet, Activity } from 'lucide-react';
import { useState } from 'react';

export default function ReportTypeCardExample() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="grid gap-4 md:grid-cols-2 p-6">
      <ReportTypeCard
        title="Complete Blood Count"
        description="Comprehensive blood cell analysis including RBC, WBC, and platelets"
        icon={Droplet}
        selected={selected === 'cbc'}
        onClick={() => setSelected('cbc')}
      />
      <ReportTypeCard
        title="Lipid Profile"
        description="Cholesterol and triglyceride levels assessment"
        icon={Activity}
        selected={selected === 'lipid'}
        onClick={() => setSelected('lipid')}
      />
    </div>
  );
}
