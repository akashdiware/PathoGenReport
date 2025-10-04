import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Printer, AlertTriangle, TrendingUp, TrendingDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell, ReferenceLine } from "recharts";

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

function parseRange(range: string): { min: number; max: number } | { threshold: number; operator: string } | null {
  const rangeStr = range.trim();
  
  if (rangeStr.includes('-')) {
    const parts = rangeStr.split('-').map(p => parseFloat(p.trim()));
    if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
      return { min: parts[0], max: parts[1] };
    }
  }
  
  if (rangeStr.startsWith('<')) {
    const val = parseFloat(rangeStr.substring(1).trim());
    if (!isNaN(val)) return { threshold: val, operator: '<' };
  }
  
  if (rangeStr.startsWith('>')) {
    const val = parseFloat(rangeStr.substring(1).trim());
    if (!isNaN(val)) return { threshold: val, operator: '>' };
  }
  
  return null;
}

function checkValueStatus(value: string, range: string): 'normal' | 'high' | 'low' | 'unknown' {
  const numValue = parseFloat(value);
  if (isNaN(numValue)) return 'unknown';
  
  const parsed = parseRange(range);
  if (!parsed) return 'unknown';
  
  if ('min' in parsed && 'max' in parsed) {
    if (numValue < parsed.min) return 'low';
    if (numValue > parsed.max) return 'high';
    return 'normal';
  }
  
  if ('threshold' in parsed) {
    if (parsed.operator === '<') {
      return numValue < parsed.threshold ? 'normal' : 'high';
    }
    if (parsed.operator === '>') {
      return numValue > parsed.threshold ? 'normal' : 'low';
    }
  }
  
  return 'unknown';
}

function getChartData(testResults: TestResult[]) {
  return testResults.map(result => {
    const numValue = parseFloat(result.result);
    const parsed = parseRange(result.referenceRange);
    let minRange = 0;
    let maxRange = 0;
    
    if (parsed && 'min' in parsed) {
      minRange = parsed.min;
      maxRange = parsed.max;
    } else if (parsed && 'threshold' in parsed) {
      if (parsed.operator === '<') {
        maxRange = parsed.threshold;
      } else {
        minRange = parsed.threshold;
      }
    }
    
    return {
      name: result.parameter,
      value: isNaN(numValue) ? 0 : numValue,
      min: minRange,
      max: maxRange,
      status: checkValueStatus(result.result, result.referenceRange)
    };
  });
}

export function ReportPreview({ labData, patientData, testResults, reportType }: ReportPreviewProps) {
  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    console.log('Download PDF triggered');
  };

  const chartData = getChartData(testResults);
  const abnormalCount = testResults.filter(r => {
    const status = checkValueStatus(r.result, r.referenceRange);
    return status === 'high' || status === 'low';
  }).length;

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
        {abnormalCount > 0 && (
          <Badge variant="destructive" className="ml-auto flex items-center gap-1">
            <AlertTriangle className="h-3 w-3" />
            {abnormalCount} Abnormal {abnormalCount === 1 ? 'Value' : 'Values'}
          </Badge>
        )}
      </div>

      <Card className="print:shadow-none" data-testid="card-report-preview">
        <CardContent className="p-8">
          <div className="border-b-2 border-primary pb-4 mb-6">
            <h1 className="text-3xl font-bold text-center text-primary" data-testid="text-lab-name">{labData.labName}</h1>
            <p className="text-center text-sm text-muted-foreground mt-1">{labData.address}</p>
            <div className="text-center text-sm text-muted-foreground mt-1">
              <span className="font-medium">Phone:</span> {labData.phone}
              {labData.email && <span className="ml-4"><span className="font-medium">Email:</span> {labData.email}</span>}
            </div>
            {labData.registrationNumber && (
              <p className="text-center text-xs text-muted-foreground mt-1">
                <span className="font-medium">Registration No:</span> {labData.registrationNumber}
              </p>
            )}
          </div>

          <div className="mb-6">
            <div className="bg-primary/5 p-4 rounded-lg border-l-4 border-primary">
              <h2 className="text-xl font-bold mb-3" data-testid="text-report-type">{reportType}</h2>
              <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                <div className="flex">
                  <span className="font-semibold text-muted-foreground w-32">Patient Name:</span>
                  <span className="font-medium" data-testid="text-patient-name">{patientData.patientName}</span>
                </div>
                <div className="flex">
                  <span className="font-semibold text-muted-foreground w-32">Age/Gender:</span>
                  <span className="font-medium">{patientData.age} / {patientData.gender}</span>
                </div>
                <div className="flex">
                  <span className="font-semibold text-muted-foreground w-32">Sample ID:</span>
                  <span className="font-mono font-medium">{patientData.sampleId}</span>
                </div>
                <div className="flex">
                  <span className="font-semibold text-muted-foreground w-32">Collection Date:</span>
                  <span className="font-medium">{patientData.collectionDate}</span>
                </div>
                {patientData.referringDoctor && (
                  <div className="flex col-span-2">
                    <span className="font-semibold text-muted-foreground w-32">Referring Doctor:</span>
                    <span className="font-medium">{patientData.referringDoctor}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mb-6 print:hidden">
            <h3 className="text-lg font-semibold mb-4">Visual Analysis</h3>
            <div className="bg-card p-4 rounded-lg border">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="name" 
                    angle={-45} 
                    textAnchor="end" 
                    height={100}
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={
                          entry.status === 'high' ? 'hsl(0, 84%, 60%)' : 
                          entry.status === 'low' ? 'hsl(38, 92%, 50%)' : 
                          'hsl(142, 71%, 45%)'
                        }
                      />
                    ))}
                  </Bar>
                  {chartData.map((entry, index) => (
                    entry.max > 0 && (
                      <ReferenceLine 
                        key={`ref-${index}`}
                        y={entry.max} 
                        stroke="hsl(220, 13%, 91%)" 
                        strokeDasharray="3 3"
                      />
                    )
                  ))}
                </BarChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-4 mt-4 text-xs">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded-full bg-chart-2"></div>
                  <span>Normal</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded-full bg-destructive"></div>
                  <span>High</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded-full bg-chart-3"></div>
                  <span>Low</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3">Test Results</h3>
            <div className="overflow-hidden rounded-lg border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-muted/50 border-b">
                    <th className="text-left py-3 px-4 font-semibold">Parameter</th>
                    <th className="text-left py-3 px-4 font-semibold">Result</th>
                    <th className="text-left py-3 px-4 font-semibold">Unit</th>
                    <th className="text-left py-3 px-4 font-semibold">Reference Range</th>
                    <th className="text-left py-3 px-4 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {testResults.map((result, index) => {
                    const status = checkValueStatus(result.result, result.referenceRange);
                    const isAbnormal = status === 'high' || status === 'low';
                    
                    return (
                      <tr 
                        key={index} 
                        className={`border-b ${isAbnormal ? 'bg-destructive/5' : ''}`}
                        data-testid={`row-test-result-${index}`}
                      >
                        <td className="py-3 px-4 font-medium">{result.parameter}</td>
                        <td className={`py-3 px-4 font-mono ${isAbnormal ? 'font-bold text-lg' : 'font-semibold'}`}>
                          <div className="flex items-center gap-2">
                            {result.result}
                            {status === 'high' && (
                              <TrendingUp className="h-4 w-4 text-destructive" />
                            )}
                            {status === 'low' && (
                              <TrendingDown className="h-4 w-4 text-chart-3" />
                            )}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-muted-foreground">{result.unit}</td>
                        <td className="py-3 px-4 text-muted-foreground font-mono text-xs">
                          {result.referenceRange}
                        </td>
                        <td className="py-3 px-4">
                          {status === 'normal' && (
                            <Badge variant="outline" className="bg-chart-2/10 text-chart-2 border-chart-2/20">
                              Normal
                            </Badge>
                          )}
                          {status === 'high' && (
                            <Badge variant="destructive" className="font-semibold">
                              High ↑
                            </Badge>
                          )}
                          {status === 'low' && (
                            <Badge className="bg-chart-3/90 text-white font-semibold">
                              Low ↓
                            </Badge>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {abnormalCount > 0 && (
            <div className="mb-6 p-4 bg-destructive/5 border-l-4 border-destructive rounded print:hidden">
              <div className="flex items-start gap-2">
                <AlertTriangle className="h-5 w-5 text-destructive mt-0.5" />
                <div>
                  <h4 className="font-semibold text-destructive">Attention Required</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    {abnormalCount} parameter{abnormalCount > 1 ? 's are' : ' is'} outside the normal reference range. 
                    Please consult with your healthcare provider for proper evaluation and guidance.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="border-t-2 pt-6 mt-8">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-xs text-muted-foreground">
                  <span className="font-semibold">Report Generated:</span> {new Date().toLocaleDateString('en-IN', { 
                    day: '2-digit', 
                    month: 'long', 
                    year: 'numeric' 
                  })}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  <span className="font-semibold">Report ID:</span> {patientData.sampleId}
                </p>
              </div>
              <div className="text-center">
                <div className="border-t-2 border-foreground w-48 mb-1"></div>
                <p className="text-sm font-semibold">Authorized Signatory</p>
                <p className="text-xs text-muted-foreground">Pathologist</p>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t text-xs text-muted-foreground text-center">
            <p>This is a computer-generated report. Results should be correlated clinically.</p>
            <p className="mt-1">For any queries, please contact the laboratory.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
