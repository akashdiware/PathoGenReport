import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ReportTypeCard } from "@/components/ReportTypeCard";
import { ReportPreview } from "@/components/ReportPreview";
import { Droplet, Activity, Zap, Beaker, FlaskConical, TestTube } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { clientStorage } from "@/lib/clientStorage";
import { useLocation } from "wouter";

const reportTypes = [
  {
    id: "cbc",
    title: "Complete Blood Count",
    description: "Comprehensive blood cell analysis including RBC, WBC, and platelets",
    icon: Droplet,
    fields: [
      { name: "Hemoglobin", unit: "g/dL", range: "13.0 - 17.0" },
      { name: "RBC Count", unit: "mill/cumm", range: "4.5 - 5.5" },
      { name: "WBC Count", unit: "/cumm", range: "4000 - 11000" },
      { name: "Platelet Count", unit: "/cumm", range: "150000 - 450000" },
      { name: "Hematocrit", unit: "%", range: "38.8 - 50.0" },
      { name: "MCV", unit: "fL", range: "80 - 100" },
    ],
  },
  {
    id: "lipid",
    title: "Lipid Profile",
    description: "Cholesterol and triglyceride levels assessment",
    icon: Activity,
    fields: [
      { name: "Total Cholesterol", unit: "mg/dL", range: "< 200" },
      { name: "HDL Cholesterol", unit: "mg/dL", range: "> 40" },
      { name: "LDL Cholesterol", unit: "mg/dL", range: "< 100" },
      { name: "Triglycerides", unit: "mg/dL", range: "< 150" },
      { name: "VLDL Cholesterol", unit: "mg/dL", range: "< 30" },
    ],
  },
  {
    id: "liver",
    title: "Liver Function Test",
    description: "Assess liver health and function markers",
    icon: Zap,
    fields: [
      { name: "SGOT (AST)", unit: "U/L", range: "0 - 40" },
      { name: "SGPT (ALT)", unit: "U/L", range: "0 - 41" },
      { name: "Bilirubin Total", unit: "mg/dL", range: "0.3 - 1.2" },
      { name: "Bilirubin Direct", unit: "mg/dL", range: "< 0.3" },
      { name: "Alkaline Phosphatase", unit: "U/L", range: "44 - 147" },
      { name: "Total Protein", unit: "g/dL", range: "6.0 - 8.3" },
    ],
  },
  {
    id: "kidney",
    title: "Kidney Function Test",
    description: "Evaluate kidney health and waste filtration",
    icon: Beaker,
    fields: [
      { name: "Creatinine", unit: "mg/dL", range: "0.7 - 1.3" },
      { name: "Blood Urea", unit: "mg/dL", range: "15 - 40" },
      { name: "Uric Acid", unit: "mg/dL", range: "3.5 - 7.2" },
      { name: "Sodium", unit: "mEq/L", range: "136 - 145" },
      { name: "Potassium", unit: "mEq/L", range: "3.5 - 5.0" },
      { name: "Chloride", unit: "mEq/L", range: "96 - 106" },
    ],
  },
  {
    id: "thyroid",
    title: "Thyroid Profile",
    description: "Thyroid hormone level assessment",
    icon: FlaskConical,
    fields: [
      { name: "TSH", unit: "μIU/mL", range: "0.4 - 4.0" },
      { name: "T3 Total", unit: "ng/dL", range: "80 - 200" },
      { name: "T4 Total", unit: "μg/dL", range: "5.0 - 12.0" },
      { name: "Free T3", unit: "pg/mL", range: "2.3 - 4.2" },
      { name: "Free T4", unit: "ng/dL", range: "0.8 - 1.8" },
    ],
  },
  {
    id: "diabetes",
    title: "Diabetes Panel",
    description: "Blood sugar and diabetes markers",
    icon: TestTube,
    fields: [
      { name: "Fasting Blood Sugar", unit: "mg/dL", range: "70 - 100" },
      { name: "HbA1c", unit: "%", range: "< 5.7" },
      { name: "Postprandial Sugar", unit: "mg/dL", range: "< 140" },
      { name: "Average Blood Glucose", unit: "mg/dL", range: "70 - 126" },
    ],
  },
];

export default function NewReport() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const [selectedReportType, setSelectedReportType] = useState<string | null>(null);
  const [patientData, setPatientData] = useState({
    patientName: "",
    age: "",
    gender: "",
    sampleId: "",
    collectionDate: "",
    referringDoctor: "",
  });
  const [testResults, setTestResults] = useState<Record<string, string>>({});
  const { toast } = useToast();

  const selectedReport = reportTypes.find((rt) => rt.id === selectedReportType);

  const handlePatientDataChange = (field: string, value: string) => {
    setPatientData((prev) => ({ ...prev, [field]: value }));
  };

  const handleTestResultChange = (fieldName: string, value: string) => {
    setTestResults((prev) => ({ ...prev, [fieldName]: value }));
  };

  const handleGenerateReport = () => {
    if (!selectedReport) return;

    const report = {
      reportType: selectedReport.title,
      patientName: patientData.patientName,
      age: patientData.age,
      gender: patientData.gender,
      sampleId: patientData.sampleId,
      collectionDate: patientData.collectionDate,
      referringDoctor: patientData.referringDoctor,
      testResults: selectedReport.fields.map(field => ({
        parameter: field.name,
        result: testResults[field.name] || "",
        unit: field.unit,
        referenceRange: field.range,
      })),
    };

    clientStorage.saveReport(report);
    
    toast({
      title: "Report Generated",
      description: "The report has been saved successfully.",
    });

    setTimeout(() => {
      setLocation('/history');
    }, 1500);
  };

  const labSettings = clientStorage.getLabSettings();
  const labData = labSettings || {
    labName: "Your Diagnostic Center",
    address: "Please configure lab settings",
    phone: "+91 XXXXXXXXXX",
    email: "",
    registrationNumber: "",
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold" data-testid="text-page-title">Create New Report</h1>
        <p className="text-muted-foreground">Follow the steps to generate a pathology report</p>
      </div>

      <div className="flex gap-2 mb-4">
        {[1, 2, 3, 4].map((s) => (
          <div
            key={s}
            className={`flex-1 h-2 rounded-full ${s <= step ? "bg-primary" : "bg-muted"}`}
            data-testid={`progress-step-${s}`}
          />
        ))}
      </div>

      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle>Step 1: Patient Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="patientName">Patient Name *</Label>
                <Input
                  id="patientName"
                  data-testid="input-patient-name"
                  value={patientData.patientName}
                  onChange={(e) => handlePatientDataChange("patientName", e.target.value)}
                  placeholder="Enter patient name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="age">Age *</Label>
                <Input
                  id="age"
                  data-testid="input-age"
                  value={patientData.age}
                  onChange={(e) => handlePatientDataChange("age", e.target.value)}
                  placeholder="Enter age"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gender">Gender *</Label>
                <Select value={patientData.gender} onValueChange={(value) => handlePatientDataChange("gender", value)}>
                  <SelectTrigger id="gender" data-testid="select-gender">
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="sampleId">Sample ID *</Label>
                <Input
                  id="sampleId"
                  data-testid="input-sample-id"
                  value={patientData.sampleId}
                  onChange={(e) => handlePatientDataChange("sampleId", e.target.value)}
                  placeholder="e.g., LAB2024001"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="collectionDate">Collection Date *</Label>
                <Input
                  id="collectionDate"
                  type="date"
                  data-testid="input-collection-date"
                  value={patientData.collectionDate}
                  onChange={(e) => handlePatientDataChange("collectionDate", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="referringDoctor">Referring Doctor</Label>
                <Input
                  id="referringDoctor"
                  data-testid="input-referring-doctor"
                  value={patientData.referringDoctor}
                  onChange={(e) => handlePatientDataChange("referringDoctor", e.target.value)}
                  placeholder="Dr. Name (optional)"
                />
              </div>
            </div>
            <Button 
              onClick={() => setStep(2)} 
              disabled={!patientData.patientName || !patientData.age || !patientData.gender || !patientData.sampleId || !patientData.collectionDate}
              data-testid="button-next-step"
            >
              Next
            </Button>
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <Card>
          <CardHeader>
            <CardTitle>Step 2: Select Report Type</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              {reportTypes.map((reportType) => (
                <ReportTypeCard
                  key={reportType.id}
                  title={reportType.title}
                  description={reportType.description}
                  icon={reportType.icon}
                  selected={selectedReportType === reportType.id}
                  onClick={() => setSelectedReportType(reportType.id)}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setStep(1)} data-testid="button-back">Back</Button>
              <Button onClick={() => setStep(3)} disabled={!selectedReportType} data-testid="button-next-step">Next</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 3 && selectedReport && (
        <Card>
          <CardHeader>
            <CardTitle>Step 3: Enter Test Results - {selectedReport.title}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {selectedReport.fields.map((field) => (
                <div key={field.name} className="space-y-2">
                  <Label htmlFor={field.name}>
                    {field.name}
                    <span className="text-xs text-muted-foreground ml-2">
                      ({field.unit})
                    </span>
                  </Label>
                  <Input
                    id={field.name}
                    data-testid={`input-test-${field.name.toLowerCase().replace(/\s+/g, '-')}`}
                    value={testResults[field.name] || ""}
                    onChange={(e) => handleTestResultChange(field.name, e.target.value)}
                    placeholder={`Range: ${field.range}`}
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setStep(2)} data-testid="button-back">Back</Button>
              <Button onClick={() => setStep(4)} data-testid="button-next-step">Next</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 4 && selectedReport && (
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Step 4: Review & Generate Report</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setStep(3)} data-testid="button-back">Back</Button>
                <Button onClick={handleGenerateReport} data-testid="button-generate-report">Save Report</Button>
              </div>
            </CardContent>
          </Card>

          <ReportPreview
            labData={labData}
            patientData={patientData}
            testResults={selectedReport.fields.map((field) => ({
              parameter: field.name,
              result: testResults[field.name] || "-",
              unit: field.unit,
              referenceRange: field.range,
            }))}
            reportType={selectedReport.title}
          />
        </div>
      )}
    </div>
  );
}
