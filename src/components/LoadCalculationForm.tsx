import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LoadCalculationData, OtherLoad } from "@/types/load-calculation";
import { Plus, Trash2 } from "lucide-react";

interface LoadCalculationFormProps {
  onSubmit: (data: LoadCalculationData) => void;
}

export function LoadCalculationForm({ onSubmit }: LoadCalculationFormProps) {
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
    heatingLoad: {
      heatingVA: 0,
    },
    coolingLoad: {
      acUnits: 0,
      vaPerUnit: 5000,
    },
    otherLoads: [],
    proposedServiceAmperage: 200,
  });

  const [otherLoadInput, setOtherLoadInput] = useState({
    name: "",
    count: 1,
    vaPerItem: 0,
  });

  const addOtherLoad = () => {
    if (otherLoadInput.name && otherLoadInput.vaPerItem > 0) {
      setFormData({
        ...formData,
        otherLoads: [...formData.otherLoads, { ...otherLoadInput }],
      });
      setOtherLoadInput({ name: "", count: 1, vaPerItem: 0 });
    }
  };

  const removeOtherLoad = (index: number) => {
    setFormData({
      ...formData,
      otherLoads: formData.otherLoads.filter((_, i) => i !== index),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Project Information</CardTitle>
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
              <Label htmlFor="jobNumber">Job Number</Label>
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
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="squareFootage">Square Footage</Label>
            <Input
              id="squareFootage"
              type="number"
              required
              min="0"
              value={formData.generalLoad.squareFootage || ""}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  generalLoad: {
                    ...formData.generalLoad,
                    squareFootage: parseInt(e.target.value) || 0,
                  },
                })
              }
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="smallApplianceCircuits">Small Appliance Circuits</Label>
            <Input
              id="smallApplianceCircuits"
              type="number"
              required
              min="0"
              value={formData.generalLoad.smallApplianceCircuits}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  generalLoad: {
                    ...formData.generalLoad,
                    smallApplianceCircuits: parseInt(e.target.value) || 0,
                  },
                })
              }
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="laundryCircuits">Laundry Circuits</Label>
            <Input
              id="laundryCircuits"
              type="number"
              required
              min="0"
              value={formData.generalLoad.laundryCircuits}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  generalLoad: {
                    ...formData.generalLoad,
                    laundryCircuits: parseInt(e.target.value) || 0,
                  },
                })
              }
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Heating Load</CardTitle>
          <CardDescription>Electric heating system rating</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="heatingVA">Heating VA (Volt-Amperes)</Label>
            <Input
              id="heatingVA"
              type="number"
              min="0"
              value={formData.heatingLoad.heatingVA || ""}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  heatingLoad: { heatingVA: parseInt(e.target.value) || 0 },
                })
              }
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Cooling Load</CardTitle>
          <CardDescription>Air conditioning units</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="acUnits">Number of AC Units</Label>
            <Input
              id="acUnits"
              type="number"
              min="0"
              value={formData.coolingLoad.acUnits || ""}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  coolingLoad: {
                    ...formData.coolingLoad,
                    acUnits: parseInt(e.target.value) || 0,
                  },
                })
              }
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="vaPerUnit">VA per Unit</Label>
            <Input
              id="vaPerUnit"
              type="number"
              min="0"
              value={formData.coolingLoad.vaPerUnit}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  coolingLoad: {
                    ...formData.coolingLoad,
                    vaPerUnit: parseInt(e.target.value) || 0,
                  },
                })
              }
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Other Loads</CardTitle>
          <CardDescription>Additional appliances and equipment</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {formData.otherLoads.length > 0 && (
            <div className="space-y-2">
              {formData.otherLoads.map((load, index) => (
                <div key={index} className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium">{load.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {load.count} × {load.vaPerItem.toLocaleString()} VA = {(load.count * load.vaPerItem).toLocaleString()} VA
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeOtherLoad(index)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="loadName">Load Name</Label>
              <Input
                id="loadName"
                placeholder="e.g., Range, Dryer"
                value={otherLoadInput.name}
                onChange={(e) =>
                  setOtherLoadInput({ ...otherLoadInput, name: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="loadCount">Count</Label>
              <Input
                id="loadCount"
                type="number"
                min="1"
                value={otherLoadInput.count}
                onChange={(e) =>
                  setOtherLoadInput({
                    ...otherLoadInput,
                    count: parseInt(e.target.value) || 1,
                  })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="loadVA">VA per Item</Label>
              <Input
                id="loadVA"
                type="number"
                min="0"
                value={otherLoadInput.vaPerItem || ""}
                onChange={(e) =>
                  setOtherLoadInput({
                    ...otherLoadInput,
                    vaPerItem: parseInt(e.target.value) || 0,
                  })
                }
              />
            </div>
          </div>
          <Button type="button" onClick={addOtherLoad} variant="outline" className="w-full">
            <Plus className="h-4 w-4 mr-2" />
            Add Load
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Service Amperage</CardTitle>
          <CardDescription>Proposed or existing service rating</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="proposedServiceAmperage">Proposed Service Amperage</Label>
            <Input
              id="proposedServiceAmperage"
              type="number"
              required
              min="0"
              value={formData.proposedServiceAmperage}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  proposedServiceAmperage: parseInt(e.target.value) || 0,
                })
              }
            />
          </div>
        </CardContent>
      </Card>

      <Button type="submit" className="w-full" size="lg">
        Calculate Load
      </Button>
    </form>
  );
}
