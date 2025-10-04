import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { clientStorage } from "@/lib/clientStorage";

export default function LabSettings() {
  const { toast } = useToast();
  const [settings, setSettings] = useState({
    labName: "",
    address: "",
    phone: "",
    email: "",
    registrationNumber: "",
  });

  useEffect(() => {
    const saved = clientStorage.getLabSettings();
    if (saved) {
      setSettings({
        labName: saved.labName,
        address: saved.address,
        phone: saved.phone,
        email: saved.email || "",
        registrationNumber: saved.registrationNumber || "",
      });
    }
  }, []);

  const handleChange = (field: string, value: string) => {
    setSettings((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    clientStorage.saveLabSettings(settings);
    toast({
      title: "Settings Saved",
      description: "Your laboratory settings have been updated successfully.",
    });
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold" data-testid="text-page-title">Laboratory Settings</h1>
        <p className="text-muted-foreground">Configure your pathology lab information for reports</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lab Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="labName">Laboratory Name *</Label>
            <Input
              id="labName"
              data-testid="input-lab-name"
              value={settings.labName}
              onChange={(e) => handleChange("labName", e.target.value)}
              placeholder="Enter laboratory name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Address *</Label>
            <Textarea
              id="address"
              data-testid="input-address"
              value={settings.address}
              onChange={(e) => handleChange("address", e.target.value)}
              placeholder="Enter complete address with pincode"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                data-testid="input-phone"
                value={settings.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                placeholder="+91 XXXXXXXXXX"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                data-testid="input-email"
                value={settings.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="lab@example.com"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="registrationNumber">Registration Number</Label>
            <Input
              id="registrationNumber"
              data-testid="input-registration-number"
              value={settings.registrationNumber}
              onChange={(e) => handleChange("registrationNumber", e.target.value)}
              placeholder="Lab registration/license number"
            />
          </div>

          <Button 
            onClick={handleSave} 
            disabled={!settings.labName || !settings.address || !settings.phone}
            data-testid="button-save-settings"
          >
            Save Settings
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
