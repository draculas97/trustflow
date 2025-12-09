
"use client"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"

export default function NotificationsSettingsPage() {
  const { toast } = useToast()

  const handleSave = () => {
    toast({
      title: "Settings Saved",
      description: "Your notification preferences have been updated.",
    })
  }
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>
            Manage how you receive critical notifications for your processing activities.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Email Alerts</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <Checkbox id="dpa-update" defaultChecked />
                <Label htmlFor="dpa-update" className="font-normal">
                  Updates to Data Processing Agreements (DPAs)
                </Label>
              </div>
              <div className="flex items-center space-x-3">
                <Checkbox id="security-incident" defaultChecked />
                <Label htmlFor="security-incident" className="font-normal">
                  Security incidents or potential breaches
                </Label>
              </div>
              <div className="flex items-center space-x-3">
                <Checkbox id="system-alerts" defaultChecked />
                <Label htmlFor="system-alerts" className="font-normal">
                  System health and availability alerts
                </Label>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      <div className="flex justify-end">
        <Button onClick={handleSave}>Save Changes</Button>
      </div>
    </div>
  )
}
