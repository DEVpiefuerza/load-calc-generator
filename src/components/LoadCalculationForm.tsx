import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { LoadCalculationData, COMMON_APPLIANCES, COMMON_HEATING, COMMON_COOLING, COMMON_EVSE, CalculationResult } from "@/types/load-calculation";
import { FileDown } from "lucide-react";
import { calculateNECLoad } from "@/lib/nec-calculations";
import { LiveCalculationPanel } from "./LiveCalculationPanel";
import { generateLoadCalculationPDF } from "@/lib/pdf-generator";

interface LoadCalculationFormProps {
  onSubmit?: (data: LoadCalculationData) => void;
}

export function LoadCalculationForm({ onSubmit }: LoadCalculationFormProps) {
  const [liveResult, setLiveResult] = useState<CalculationResult | null>(null);
  const [usePrefill, setUsePrefill] = useState(false);
  
  const [formData, setFormData] = useState<LoadCalculationData>({
    projectInfo: {
      address: "",
      city: "",
      state: "",
      zipCode: "",
      jobNumber: "",
      preparedBy: "",
      company: "",
      license: "",
      phone: "",
      email: "",
    },
    generalLoad: {
      squareFootage: 0,
      smallApplianceCircuits: 2,
      laundryCircuits: 1,
    },
    heatingLoads: COMMON_HEATING.map((app, idx) => ({
      name: app.name,
      count: app.defaultCount,
      vaPerItem: app.defaultVA,
      voltage: app.defaultVoltage,
      isCustom: false,
      id: `heating-${idx}`,
    })),
    coolingLoads: COMMON_COOLING.map((app, idx) => ({
      name: app.name,
      count: app.defaultCount,
      vaPerItem: app.defaultVA,
      voltage: app.defaultVoltage,
      isCustom: false,
      id: `cooling-${idx}`,
    })),
    otherLoads: COMMON_APPLIANCES.map((app, idx) => ({
      name: app.name,
      count: app.defaultCount,
      vaPerItem: app.defaultVA,
      voltage: app.defaultVoltage,
      isCustom: false,
      id: `other-${idx}`,
    })),
    evseLoads: COMMON_EVSE.map((app, idx) => ({
      name: app.name,
      count: app.defaultCount,
      vaPerItem: app.defaultVA,
      voltage: app.defaultVoltage || 240,
      isCustom: false,
      id: `evse-${idx}`,
    })),
    proposedServiceAmperage: 200,
  });

  // Recalculate whenever form data changes
  useEffect(() => {
    const result = calculateNECLoad(formData);
    setLiveResult(result);
  }, [formData]);

  const updateGeneralLoad = (field: 'squareFootage' | 'smallApplianceCircuits' | 'laundryCircuits', value: number) => {
    setFormData({
      ...formData,
      generalLoad: {
        ...formData.generalLoad,
        [field]: value,
      },
    });
  };

  const updateHeatingLoad = (index: number, field: string, value: number) => {
    const newHeatingLoads = [...formData.heatingLoads];
    newHeatingLoads[index] = { ...newHeatingLoads[index], [field]: value };
    setFormData({ ...formData, heatingLoads: newHeatingLoads });
  };

  const addCustomHeatingLoad = () => {
    const customId = `heating-custom-${Date.now()}`;
    setFormData({
      ...formData,
      heatingLoads: [
        ...formData.heatingLoads,
        { name: "Custom Heating", count: 1, vaPerItem: 0, voltage: 240, isCustom: true, id: customId },
      ],
    });
  };

  const updateCoolingLoad = (index: number, field: string, value: number) => {
    const newCoolingLoads = [...formData.coolingLoads];
    newCoolingLoads[index] = { ...newCoolingLoads[index], [field]: value };
    setFormData({ ...formData, coolingLoads: newCoolingLoads });
  };

  const addCustomCoolingLoad = () => {
    const customId = `cooling-custom-${Date.now()}`;
    setFormData({
      ...formData,
      coolingLoads: [
        ...formData.coolingLoads,
        { name: "Additional HVAC Unit", count: 1, vaPerItem: 0, voltage: 240, isCustom: true, id: customId },
      ],
    });
  };

  const updateOtherLoad = (index: number, field: string, value: number) => {
    const newOtherLoads = [...formData.otherLoads];
    newOtherLoads[index] = { ...newOtherLoads[index], [field]: value };
    setFormData({ ...formData, otherLoads: newOtherLoads });
  };

  const addCustomLoad = () => {
    const customId = `other-custom-${Date.now()}`;
    setFormData({
      ...formData,
      otherLoads: [
        ...formData.otherLoads,
        { name: "Custom Load", count: 1, vaPerItem: 0, voltage: 120, isCustom: true, id: customId },
      ],
    });
  };

  const removeCustomLoad = (index: number) => {
    const newOtherLoads = formData.otherLoads.filter((_, i) => i !== index);
    setFormData({ ...formData, otherLoads: newOtherLoads });
  };

  const removeCustomHeatingLoad = (index: number) => {
    const newHeatingLoads = formData.heatingLoads.filter((_, i) => i !== index);
    setFormData({ ...formData, heatingLoads: newHeatingLoads });
  };

  const updateCustomHeatingLoadName = (index: number, name: string) => {
    const newHeatingLoads = [...formData.heatingLoads];
    newHeatingLoads[index] = { ...newHeatingLoads[index], name };
    setFormData({ ...formData, heatingLoads: newHeatingLoads });
  };

  const removeCustomCoolingLoad = (index: number) => {
    const newCoolingLoads = formData.coolingLoads.filter((_, i) => i !== index);
    setFormData({ ...formData, coolingLoads: newCoolingLoads });
  };

  const updateCustomCoolingLoadName = (index: number, name: string) => {
    const newCoolingLoads = [...formData.coolingLoads];
    newCoolingLoads[index] = { ...newCoolingLoads[index], name };
    setFormData({ ...formData, coolingLoads: newCoolingLoads });
  };

  const updateCustomLoadName = (index: number, name: string) => {
    const newOtherLoads = [...formData.otherLoads];
    newOtherLoads[index] = { ...newOtherLoads[index], name };
    setFormData({ ...formData, otherLoads: newOtherLoads });
  };

  // EVSE handlers
  const updateEVSELoad = (index: number, field: string, value: number) => {
    const newEVSELoads = [...formData.evseLoads];
    newEVSELoads[index] = { ...newEVSELoads[index], [field]: value };
    setFormData({ ...formData, evseLoads: newEVSELoads });
  };

  const addCustomEVSELoad = () => {
    const customId = `evse-custom-${Date.now()}`;
    setFormData({
      ...formData,
      evseLoads: [
        ...formData.evseLoads,
        { name: "Custom EVSE", count: 1, vaPerItem: 0, voltage: 240, isCustom: true, id: customId },
      ],
    });
  };

  const removeCustomEVSELoad = (index: number) => {
    const newEVSELoads = formData.evseLoads.filter((_, i) => i !== index);
    setFormData({ ...formData, evseLoads: newEVSELoads });
  };

  const updateCustomEVSELoadName = (index: number, name: string) => {
    const newEVSELoads = [...formData.evseLoads];
    newEVSELoads[index] = { ...newEVSELoads[index], name };
    setFormData({ ...formData, evseLoads: newEVSELoads });
  };

  const handlePrefillToggle = (checked: boolean) => {
    setUsePrefill(checked);
    if (checked) {
      setFormData(prev => ({
        ...prev,
        projectInfo: {
          ...prev.projectInfo,
          preparedBy: "Joseph Salazar",
          company: "PIE Fuerza Corp",
          license: "1066163",
          phone: "(559) 797-6935",
          email: "joseph@piefuerza.com",
        }
      }));
    }
  };

  const handleGeneratePDF = () => {
    if (liveResult) {
      generateLoadCalculationPDF(formData, liveResult);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Project Information</span>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="prefill"
                checked={usePrefill}
                onCheckedChange={handlePrefillToggle}
              />
              <Label htmlFor="prefill" className="text-sm font-normal cursor-pointer">
                PreFill last listed info?
              </Label>
            </div>
          </CardTitle>
          <CardDescription>Enter the project and contractor details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                required
                value={formData.projectInfo.address}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    projectInfo: { ...formData.projectInfo, address: e.target.value },
                  })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                required
                value={formData.projectInfo.city}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    projectInfo: { ...formData.projectInfo, city: e.target.value },
                  })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="state">State</Label>
              <Input
                id="state"
                required
                value={formData.projectInfo.state}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    projectInfo: { ...formData.projectInfo, state: e.target.value },
                  })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="zipCode">Zip Code</Label>
              <Input
                id="zipCode"
                required
                value={formData.projectInfo.zipCode}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    projectInfo: { ...formData.projectInfo, zipCode: e.target.value },
                  })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="jobNumber">Reference / Permit #</Label>
              <Input
                id="jobNumber"
                required
                value={formData.projectInfo.jobNumber}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    projectInfo: { ...formData.projectInfo, jobNumber: e.target.value },
                  })
                }
                placeholder="Enter reference or permit number"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="preparedBy">Prepared By</Label>
              <Input
                id="preparedBy"
                required
                value={formData.projectInfo.preparedBy}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    projectInfo: { ...formData.projectInfo, preparedBy: e.target.value },
                  })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company">Company</Label>
              <Input
                id="company"
                required
                value={formData.projectInfo.company}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    projectInfo: { ...formData.projectInfo, company: e.target.value },
                  })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="license">License #</Label>
              <Input
                id="license"
                required
                value={formData.projectInfo.license}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    projectInfo: { ...formData.projectInfo, license: e.target.value },
                  })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                type="tel"
                required
                value={formData.projectInfo.phone}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    projectInfo: { ...formData.projectInfo, phone: e.target.value },
                  })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                required
                value={formData.projectInfo.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    projectInfo: { ...formData.projectInfo, email: e.target.value },
                  })
                }
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>General Load (NEC 220.82)</CardTitle>
          <CardDescription>Living space and standard circuits</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-12 gap-2 text-sm font-medium text-muted-foreground pb-2 border-b">
            <div className="col-span-4"></div>
            <div className="col-span-2 text-center">Qty.</div>
            <div className="col-span-3 text-center">VA</div>
            <div className="col-span-3 text-center">Total</div>
          </div>

          {/* Structure / Square Footage */}
          <div className="grid grid-cols-12 gap-2 items-center">
            <div className="col-span-4">
              <p className="text-sm font-medium">Structure</p>
              <p className="text-xs text-muted-foreground">3 VA per ft²</p>
            </div>
            <div className="col-span-2">
              <div className="relative">
                <Input
                  type="number"
                  min="0"
                  value={formData.generalLoad.squareFootage || ""}
                  onChange={(e) => updateGeneralLoad('squareFootage', parseInt(e.target.value) || 0)}
                  className="h-9 text-center pr-10"
                />
                <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">ft²</span>
              </div>
            </div>
            <div className="col-span-3 flex items-center justify-center">
              <span className="text-sm">3</span>
            </div>
            <div className="col-span-3 flex items-center justify-center">
              <Input
                value={(formData.generalLoad.squareFootage * 3).toLocaleString()}
                readOnly
                className="h-9 text-center bg-muted"
              />
            </div>
          </div>

          {/* Small Appliance Circuits */}
          <div className="grid grid-cols-12 gap-2 items-center">
            <div className="col-span-4">
              <p className="text-sm font-medium">Small appliance circuits</p>
              <p className="text-xs text-muted-foreground">1,500 VA each</p>
            </div>
            <div className="col-span-2">
              <Input
                type="number"
                min="0"
                value={formData.generalLoad.smallApplianceCircuits}
                onChange={(e) => updateGeneralLoad('smallApplianceCircuits', parseInt(e.target.value) || 0)}
                className="h-9 text-center"
              />
            </div>
            <div className="col-span-3 flex items-center justify-center">
              <span className="text-sm">1,500</span>
            </div>
            <div className="col-span-3 flex items-center justify-center">
              <Input
                value={(formData.generalLoad.smallApplianceCircuits * 1500).toLocaleString()}
                readOnly
                className="h-9 text-center bg-muted"
              />
            </div>
          </div>

          {/* Laundry Circuits */}
          <div className="grid grid-cols-12 gap-2 items-center">
            <div className="col-span-4">
              <p className="text-sm font-medium">Laundry circuits</p>
              <p className="text-xs text-muted-foreground">1,500 VA each</p>
            </div>
            <div className="col-span-2">
              <Input
                type="number"
                min="0"
                value={formData.generalLoad.laundryCircuits}
                onChange={(e) => updateGeneralLoad('laundryCircuits', parseInt(e.target.value) || 0)}
                className="h-9 text-center"
              />
            </div>
            <div className="col-span-3 flex items-center justify-center">
              <span className="text-sm">1,500</span>
            </div>
            <div className="col-span-3 flex items-center justify-center">
              <Input
                value={(formData.generalLoad.laundryCircuits * 1500).toLocaleString()}
                readOnly
                className="h-9 text-center bg-muted"
              />
            </div>
          </div>

          {/* General Load Total */}
          <div className="grid grid-cols-12 gap-2 items-center pt-2 border-t">
            <div className="col-span-9 text-right">
              <span className="text-sm font-bold text-muted-foreground">Total:</span>
            </div>
            <div className="col-span-3 flex items-center justify-center">
              <span className="text-sm font-bold">{liveResult?.generalLoadTotal.toLocaleString() || 0} VA</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Heating Load</CardTitle>
          <CardDescription>Electric heating system rating</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-12 gap-2 text-sm font-medium text-muted-foreground pb-2 border-b">
            <div className="col-span-4"></div>
            <div className="col-span-2 text-center">Qty.</div>
            <div className="col-span-2 text-center">VA</div>
            <div className="col-span-2 text-center">V</div>
            <div className="col-span-2 text-center">Total</div>
          </div>
          {formData.heatingLoads.map((load, index) => {
            const heatingSpec = COMMON_HEATING[index];
            const total = load.count * load.vaPerItem;
            const amps = load.voltage ? (load.vaPerItem / load.voltage).toFixed(1) : 0;
            const description = `${load.vaPerItem} VA (${amps}A at ${load.voltage}V)`;
            
            return (
              <div key={load.id || `heating-${index}`} className="grid grid-cols-12 gap-2 items-center">
                <div className="col-span-4">
                  {load.isCustom ? (
                    <Input
                      value={load.name}
                      onChange={(e) => updateCustomHeatingLoadName(index, e.target.value)}
                      className="h-8 text-sm font-medium mb-1"
                      placeholder="Custom heating name"
                    />
                  ) : (
                    <p className="text-sm font-medium">{load.name}</p>
                  )}
                  <p className="text-xs text-muted-foreground">{description}</p>
                </div>
                <div className="col-span-2">
                  <Input
                    type="number"
                    min="0"
                    value={load.count}
                    onChange={(e) => updateHeatingLoad(index, 'count', parseInt(e.target.value) || 0)}
                    className="h-9 text-center"
                  />
                </div>
                <div className="col-span-2">
                  <Input
                    type="number"
                    min="0"
                    value={load.vaPerItem}
                    onChange={(e) => updateHeatingLoad(index, 'vaPerItem', parseInt(e.target.value) || 0)}
                    className="h-9 text-center"
                  />
                </div>
                <div className="col-span-2">
                  {load.isCustom ? (
                    <select
                      value={load.voltage}
                      onChange={(e) => updateHeatingLoad(index, 'voltage', parseInt(e.target.value))}
                      className="h-9 w-full rounded-md border border-input bg-background px-2 text-sm"
                    >
                      <option value={120}>120</option>
                      <option value={240}>240</option>
                    </select>
                  ) : (
                    <div className="h-9 flex items-center justify-center text-sm text-muted-foreground">
                      {load.voltage}
                    </div>
                  )}
                </div>
                <div className="col-span-2 flex items-center gap-2">
                  <div className="flex-1 h-9 flex items-center justify-center bg-muted rounded-md text-sm font-medium">
                    {total.toLocaleString()}
                  </div>
                  {load.isCustom && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-9 w-9"
                      onClick={() => removeCustomHeatingLoad(index)}
                    >
                      ×
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
          
          {/* Heating Load Total */}
          <div className="grid grid-cols-12 gap-2 items-center pt-2 border-t">
            <div className="col-span-10 text-right">
              <span className="text-sm font-bold text-muted-foreground">Total:</span>
            </div>
            <div className="col-span-2 flex items-center justify-center">
              <span className="text-sm font-bold">{liveResult?.heatingLoadTotal.toLocaleString() || 0} VA</span>
            </div>
          </div>
          
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addCustomHeatingLoad}
            className="w-full"
          >
            + Add Custom Heating Load
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Cooling Load</CardTitle>
          <CardDescription>Air conditioning units</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-12 gap-2 text-sm font-medium text-muted-foreground pb-2 border-b">
            <div className="col-span-4"></div>
            <div className="col-span-2 text-center">Qty.</div>
            <div className="col-span-2 text-center">VA</div>
            <div className="col-span-2 text-center">V</div>
            <div className="col-span-2 text-center">Total</div>
          </div>
          {formData.coolingLoads.map((load, index) => {
            const coolingSpec = COMMON_COOLING[index];
            const total = load.count * load.vaPerItem;
            const amps = load.voltage ? (load.vaPerItem / load.voltage).toFixed(1) : 0;
            const description = `${load.vaPerItem} VA (${amps}A at ${load.voltage}V)`;
            
            return (
              <div key={load.id || `cooling-${index}`} className="grid grid-cols-12 gap-2 items-center">
                <div className="col-span-4">
                  {load.isCustom ? (
                    <Input
                      value={load.name}
                      onChange={(e) => updateCustomCoolingLoadName(index, e.target.value)}
                      className="h-8 text-sm font-medium mb-1"
                      placeholder="Custom cooling name"
                    />
                  ) : (
                    <p className="text-sm font-medium">{load.name}</p>
                  )}
                  <p className="text-xs text-muted-foreground">{description}</p>
                </div>
                <div className="col-span-2">
                  <Input
                    type="number"
                    min="0"
                    value={load.count}
                    onChange={(e) => updateCoolingLoad(index, 'count', parseInt(e.target.value) || 0)}
                    className="h-9 text-center"
                  />
                </div>
                <div className="col-span-2">
                  <Input
                    type="number"
                    min="0"
                    value={load.vaPerItem}
                    onChange={(e) => updateCoolingLoad(index, 'vaPerItem', parseInt(e.target.value) || 0)}
                    className="h-9 text-center"
                  />
                </div>
                <div className="col-span-2">
                  {load.isCustom ? (
                    <select
                      value={load.voltage}
                      onChange={(e) => updateCoolingLoad(index, 'voltage', parseInt(e.target.value))}
                      className="h-9 w-full rounded-md border border-input bg-background px-2 text-sm"
                    >
                      <option value={120}>120</option>
                      <option value={240}>240</option>
                    </select>
                  ) : (
                    <div className="h-9 flex items-center justify-center text-sm text-muted-foreground">
                      {load.voltage}
                    </div>
                  )}
                </div>
                <div className="col-span-2 flex items-center gap-2">
                  <div className="flex-1 h-9 flex items-center justify-center bg-muted rounded-md text-sm font-medium">
                    {total.toLocaleString()}
                  </div>
                  {load.isCustom && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-9 w-9"
                      onClick={() => removeCustomCoolingLoad(index)}
                    >
                      ×
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
          
          {/* Cooling Load Total */}
          <div className="grid grid-cols-12 gap-2 items-center pt-2 border-t">
            <div className="col-span-10 text-right">
              <span className="text-sm font-bold text-muted-foreground">Total:</span>
            </div>
            <div className="col-span-2 flex items-center justify-center">
              <span className="text-sm font-bold">{liveResult?.coolingLoadTotal.toLocaleString() || 0} VA</span>
            </div>
          </div>
          
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addCustomCoolingLoad}
            className="w-full"
          >
            + Add Custom Cooling Load
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Other Electrical Load</CardTitle>
          <CardDescription>Common appliances and equipment</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-12 gap-2 text-sm font-medium text-muted-foreground pb-2 border-b">
            <div className="col-span-4"></div>
            <div className="col-span-2 text-center">Qty.</div>
            <div className="col-span-2 text-center">VA</div>
            <div className="col-span-2 text-center">V</div>
            <div className="col-span-2 text-center">Total</div>
          </div>
          {formData.otherLoads.map((load, index) => {
            const appliance = COMMON_APPLIANCES[index];
            const total = load.count * load.vaPerItem;
            const amps = load.voltage ? (load.vaPerItem / load.voltage).toFixed(1) : 0;
            const description = `${load.vaPerItem} VA (${amps}A at ${load.voltage}V)`;
            
            return (
              <div key={load.id || `other-${index}`} className="grid grid-cols-12 gap-2 items-center">
                <div className="col-span-4">
                  {load.isCustom ? (
                    <Input
                      value={load.name}
                      onChange={(e) => updateCustomLoadName(index, e.target.value)}
                      className="h-8 text-sm font-medium mb-1"
                      placeholder="Custom load name"
                    />
                  ) : (
                    <p className="text-sm font-medium">{load.name}</p>
                  )}
                  <p className="text-xs text-muted-foreground">{description}</p>
                </div>
                <div className="col-span-2">
                  <Input
                    type="number"
                    min="0"
                    value={load.count}
                    onChange={(e) => updateOtherLoad(index, 'count', parseInt(e.target.value) || 0)}
                    className="h-9 text-center"
                  />
                </div>
                <div className="col-span-2">
                  <Input
                    type="number"
                    min="0"
                    value={load.vaPerItem}
                    onChange={(e) => updateOtherLoad(index, 'vaPerItem', parseInt(e.target.value) || 0)}
                    className="h-9 text-center"
                  />
                </div>
                <div className="col-span-2">
                  {appliance?.hasVoltageOption || load.isCustom ? (
                    <select
                      value={load.voltage}
                      onChange={(e) => updateOtherLoad(index, 'voltage', parseInt(e.target.value))}
                      className="h-9 w-full rounded-md border border-input bg-background px-2 text-sm"
                    >
                      <option value={120}>120</option>
                      <option value={240}>240</option>
                    </select>
                  ) : (
                    <div className="h-9 flex items-center justify-center text-sm text-muted-foreground">
                      {load.voltage}
                    </div>
                  )}
                </div>
                <div className="col-span-2 flex items-center gap-2">
                  <div className="flex-1 h-9 flex items-center justify-center bg-muted rounded-md text-sm font-medium">
                    {total.toLocaleString()}
                  </div>
                  {load.isCustom && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-9 w-9"
                      onClick={() => removeCustomLoad(index)}
                    >
                      ×
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
          
          {/* Other Load Total */}
          <div className="grid grid-cols-12 gap-2 items-center pt-2 border-t">
            <div className="col-span-10 text-right">
              <span className="text-sm font-bold text-muted-foreground">Total:</span>
            </div>
            <div className="col-span-2 flex items-center justify-center">
              <span className="text-sm font-bold">{liveResult?.otherLoadTotal.toLocaleString() || 0} VA</span>
            </div>
          </div>
          
          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={addCustomLoad}
          >
            + Add Custom Load
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>EVSE Load (NEC 625.42)</CardTitle>
          <CardDescription>Electric Vehicle Service Equipment - calculated at 100%</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-12 gap-2 text-sm font-medium text-muted-foreground pb-2 border-b">
            <div className="col-span-4"></div>
            <div className="col-span-2 text-center">Qty.</div>
            <div className="col-span-2 text-center">VA</div>
            <div className="col-span-2 text-center">V</div>
            <div className="col-span-2 text-center">Total</div>
          </div>
          {formData.evseLoads.map((load, index) => {
            const evseSpec = COMMON_EVSE[index];
            const total = load.count * load.vaPerItem;
            const amps = load.voltage ? (load.vaPerItem / load.voltage).toFixed(1) : 0;
            const description = `${load.vaPerItem.toLocaleString()} VA (${amps}A at ${load.voltage}V)`;
            
            return (
              <div key={load.id || `evse-${index}`} className="grid grid-cols-12 gap-2 items-center">
                <div className="col-span-4">
                  {load.isCustom ? (
                    <Input
                      value={load.name}
                      onChange={(e) => updateCustomEVSELoadName(index, e.target.value)}
                      className="h-8 text-sm font-medium mb-1"
                      placeholder="Custom EVSE name"
                    />
                  ) : (
                    <p className="text-sm font-medium">{load.name}</p>
                  )}
                  <p className="text-xs text-muted-foreground">{description}</p>
                </div>
                <div className="col-span-2">
                  <Input
                    type="number"
                    min="0"
                    value={load.count}
                    onChange={(e) => updateEVSELoad(index, 'count', parseInt(e.target.value) || 0)}
                    className="h-9 text-center"
                  />
                </div>
                <div className="col-span-2">
                  <Input
                    type="number"
                    min="0"
                    value={load.vaPerItem}
                    onChange={(e) => updateEVSELoad(index, 'vaPerItem', parseInt(e.target.value) || 0)}
                    className="h-9 text-center"
                  />
                </div>
                <div className="col-span-2">
                  <div className="h-9 flex items-center justify-center text-sm text-muted-foreground">
                    {load.voltage}
                  </div>
                </div>
                <div className="col-span-2 flex items-center gap-2">
                  <div className="flex-1 h-9 flex items-center justify-center bg-muted rounded-md text-sm font-medium">
                    {total.toLocaleString()}
                  </div>
                  {load.isCustom && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-9 w-9"
                      onClick={() => removeCustomEVSELoad(index)}
                    >
                      ×
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
          
          {/* EVSE Load Total */}
          <div className="grid grid-cols-12 gap-2 items-center pt-2 border-t">
            <div className="col-span-10 text-right">
              <span className="text-sm font-bold text-muted-foreground">Total (at 100%):</span>
            </div>
            <div className="col-span-2 flex items-center justify-center">
              <span className="text-sm font-bold">{liveResult?.evseLoadTotal.toLocaleString() || 0} VA</span>
            </div>
          </div>
          
          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={addCustomEVSELoad}
          >
            + Add Custom EVSE Load
          </Button>
        </CardContent>
      </Card>

      <Button 
        onClick={handleGeneratePDF} 
        className="w-full" 
        size="lg"
        disabled={!liveResult}
      >
        <FileDown className="h-5 w-5 mr-2" />
        Generate PDF
      </Button>
      </div>

      <div className="lg:col-span-1">
        {liveResult && (
          <LiveCalculationPanel
            result={liveResult}
            onProposedServiceChange={(value) =>
              setFormData({ ...formData, proposedServiceAmperage: value })
            }
          />
        )}
      </div>
    </div>
  );
}
