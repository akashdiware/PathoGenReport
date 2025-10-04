import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Printer } from "lucide-react";

interface LabHeaderData {
  labName: string;
  address: string;
  phone: string;
  email?: string;
  registrationNumber?: string;
}

interface PatientData {
  patientName: string;
  age: string;
  gender: string;
  sampleId: string;
  collectionDate: string;
  referringDoctor?: string;
}

interface TestResult {
  parameter: string;
  result: string;
  unit: string;
  referenceRange: string;
}

interface ReportPreviewProps {
  labData: LabHeaderData;
  patientData: PatientData;
  testResults: TestResult[];
  reportType: string;
}

export function ReportPreview({ labData, patientData, testResults, reportType }: ReportPreviewProps) {
  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    console.log('Download PDF triggered');
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2 print:hidden">
        <Button onClick={handlePrint} data-testid="button-print">
          <Printer className="h-4 w-4 mr-2" />
          Print
        </Button>
        <Button onClick={handleDownload} variant="outline" data-testid="button-download-pdf">
          <Download className="h-4 w-4 mr-2" />
          Download PDF
        </Button>
      </div>

      <Card className="print:shadow-none" data-testid="card-report-preview">
        <CardContent className="p-8">
          <div className="border-b pb-4 mb-4">
            <h1 className="text-2xl font-semibold text-center" data-testid="text-lab-name">{labData.labName}</h1>
            <p className="text-center text-sm text-muted-foreground">{labData.address}</p>
            <div className="text-center text-sm text-muted-foreground">
              <span>Phone: {labData.phone}</span>
              {labData.email && <span className="ml-4">Email: {labData.email}</span>}
            </div>
            {labData.registrationNumber && (
              <p className="text-center text-xs text-muted-foreground">
                Reg. No: {labData.registrationNumber}
              </p>
            )}
          </div>

          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-3 text-center" data-testid="text-report-type">{reportType}</h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm border p-4 rounded-md">
              <div>
                <span className="font-medium">Patient Name:</span>
                <span className="ml-2" data-testid="text-patient-name">{patientData.patientName}</span>
              </div>
              <div>
                <span className="font-medium">Age/Gender:</span>
                <span className="ml-2">{patientData.age} / {patientData.gender}</span>
              </div>
              <div>
                <span className="font-medium">Sample ID:</span>
                <span className="ml-2 font-mono">{patientData.sampleId}</span>
              </div>
              <div>
                <span className="font-medium">Collection Date:</span>
                <span className="ml-2">{patientData.collectionDate}</span>
              </div>
              {patientData.referringDoctor && (
                <div className="col-span-2">
                  <span className="font-medium">Referring Doctor:</span>
                  <span className="ml-2">{patientData.referringDoctor}</span>
                </div>
              )}
            </div>
          </div>

          <div className="mb-6">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 font-semibold">Parameter</th>
                  <th className="text-left py-2 font-semibold">Result</th>
                  <th className="text-left py-2 font-semibold">Unit</th>
                  <th className="text-left py-2 font-semibold">Reference Range</th>
                </tr>
              </thead>
              <tbody>
                {testResults.map((result, index) => (
                  <tr key={index} className="border-b" data-testid={`row-test-result-${index}`}>
                    <td className="py-2">{result.parameter}</td>
                    <td className="py-2 font-mono font-medium">{result.result}</td>
                    <td className="py-2">{result.unit}</td>
                    <td className="py-2 text-muted-foreground">{result.referenceRange}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border-t pt-4 mt-8">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-xs text-muted-foreground">Report Date: {new Date().toLocaleDateString('en-IN')}</p>
              </div>
              <div className="text-center">
                <div className="border-t border-foreground w-48 mb-1"></div>
                <p className="text-sm">Authorized Signatory</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
