import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LoadCalculationData, CalculationResult } from "@/types/load-calculation";
import { generateLoadCalculationPDF } from "@/lib/pdf-generator";
import { Download, ArrowLeft } from "lucide-react";

interface LoadCalculationResultsProps {
  data: LoadCalculationData;
  result: CalculationResult;
  onBack: () => void;
}

export function LoadCalculationResults({ data, result, onBack }: LoadCalculationResultsProps) {
  const handleDownloadPDF = () => {
    generateLoadCalculationPDF(data, result);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Form
        </Button>
        <Button onClick={handleDownloadPDF}>
          <Download className="h-4 w-4 mr-2" />
          Download PDF
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Load Calculation Report</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="font-semibold">Prepared by:</p>
              <p>{data.projectInfo.preparedBy}</p>
              <p>{data.projectInfo.company} • License: #{data.projectInfo.license}</p>
              <p>{data.projectInfo.phone} • {data.projectInfo.email}</p>
            </div>
            <div className="text-right">
              <p className="font-semibold">Load calculation for:</p>
              <p>{data.projectInfo.address}</p>
              <p>{data.projectInfo.city} {data.projectInfo.state}, {data.projectInfo.zipCode}</p>
              <p>Job #: {data.projectInfo.jobNumber}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>General Load</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2">Count</th>
                  <th className="text-left py-2">VA</th>
                  <th className="text-left py-2">Total</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-2">{data.generalLoad.squareFootage.toLocaleString()} ft²</td>
                  <td className="py-2">3 VA</td>
                  <td className="py-2">{(data.generalLoad.squareFootage * 3).toLocaleString()} VA</td>
                </tr>
                <tr className="border-b">
                  <td className="py-2">{data.generalLoad.smallApplianceCircuits}</td>
                  <td className="py-2">1,500 VA</td>
                  <td className="py-2">{(data.generalLoad.smallApplianceCircuits * 1500).toLocaleString()} VA</td>
                </tr>
                <tr className="border-b">
                  <td className="py-2">{data.generalLoad.laundryCircuits}</td>
                  <td className="py-2">1,500 VA</td>
                  <td className="py-2">{(data.generalLoad.laundryCircuits * 1500).toLocaleString()} VA</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Heating Load</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2">Item</th>
                  <th className="text-left py-2">Count</th>
                  <th className="text-left py-2">VA</th>
                  <th className="text-left py-2">Total</th>
                </tr>
              </thead>
              <tbody>
                {data.heatingLoads.filter(load => load.count > 0).map((load, index) => (
                  <tr key={index} className="border-b">
                    <td className="py-2">{load.name}</td>
                    <td className="py-2">{load.count}</td>
                    <td className="py-2">{load.vaPerItem.toLocaleString()} VA</td>
                    <td className="py-2">{(load.count * load.vaPerItem).toLocaleString()} VA</td>
                  </tr>
                ))}
                {data.heatingLoads.filter(load => load.count > 0).length === 0 && (
                  <tr className="border-b">
                    <td className="py-2" colSpan={4}>—</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Cooling Load</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2">Item</th>
                  <th className="text-left py-2">Count</th>
                  <th className="text-left py-2">VA</th>
                  <th className="text-left py-2">Total</th>
                </tr>
              </thead>
              <tbody>
                {data.coolingLoads.filter(load => load.count > 0).map((load, index) => (
                  <tr key={index} className="border-b">
                    <td className="py-2">{load.name}</td>
                    <td className="py-2">{load.count}</td>
                    <td className="py-2">{load.vaPerItem.toLocaleString()} VA</td>
                    <td className="py-2">{(load.count * load.vaPerItem).toLocaleString()} VA</td>
                  </tr>
                ))}
                {data.coolingLoads.filter(load => load.count > 0).length === 0 && (
                  <tr className="border-b">
                    <td className="py-2" colSpan={4}>—</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {data.otherLoads.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Other Load</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2">Description</th>
                    <th className="text-left py-2">Count</th>
                    <th className="text-left py-2">VA</th>
                    <th className="text-left py-2">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {data.otherLoads.map((load, index) => (
                    <tr key={index} className="border-b">
                      <td className="py-2">{load.name}</td>
                      <td className="py-2">{load.count}</td>
                      <td className="py-2">{load.vaPerItem.toLocaleString()} VA</td>
                      <td className="py-2">{(load.count * load.vaPerItem).toLocaleString()} VA</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="border-primary">
        <CardHeader>
          <CardTitle>Final Calculation (NEC 220.82)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b">
              <span className="font-medium">First 8,000 VA at 100%</span>
              <span className="font-semibold">{result.first8000VA.toLocaleString()} VA</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="font-medium">Remaining load at 40%</span>
              <span className="font-semibold">{result.remainingLoad.toLocaleString()} VA</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="font-medium">HVAC load</span>
              <span className="font-semibold">{result.hvacLoad.toLocaleString()} VA</span>
            </div>
            <div className="flex justify-between py-2 border-b bg-muted px-3 rounded">
              <span className="font-bold">Total calculated load for single dwelling unit</span>
              <span className="font-bold text-primary">{result.totalCalculatedLoad.toLocaleString()} VA</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="font-medium">Calculated amperage (load / 240V)</span>
              <span className="font-semibold text-accent">{result.calculatedAmperage} A</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="font-medium">Existing or proposed service amperage</span>
              <span className="font-semibold">{result.proposedServiceAmperage} A</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleDownloadPDF} size="lg">
          <Download className="h-4 w-4 mr-2" />
          Download PDF Report
        </Button>
      </div>
    </div>
  );
}
