import { ReportPreview } from '../ReportPreview';

export default function ReportPreviewExample() {
  const labData = {
    labName: "City Diagnostic Center",
    address: "123 Medical Plaza, Mumbai, Maharashtra - 400001",
    phone: "+91 22 1234 5678",
    email: "info@citydiagnostic.com",
    registrationNumber: "MH/LAB/2020/1234",
  };

  const patientData = {
    patientName: "Rajesh Kumar",
    age: "45",
    gender: "Male",
    sampleId: "LAB2024001",
    collectionDate: "15/01/2024",
    referringDoctor: "Dr. Sharma",
  };

  const testResults = [
    { parameter: "Hemoglobin", result: "14.5", unit: "g/dL", referenceRange: "13.0 - 17.0" },
    { parameter: "RBC Count", result: "5.2", unit: "mill/cumm", referenceRange: "4.5 - 5.5" },
    { parameter: "WBC Count", result: "7800", unit: "/cumm", referenceRange: "4000 - 11000" },
    { parameter: "Platelet Count", result: "250000", unit: "/cumm", referenceRange: "150000 - 450000" },
  ];

  return (
    <div className="p-6">
      <ReportPreview
        labData={labData}
        patientData={patientData}
        testResults={testResults}
        reportType="Complete Blood Count (CBC)"
      />
    </div>
  );
}
