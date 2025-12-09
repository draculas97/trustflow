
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
            Manage how you receive notifications about your account and data.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Email Alerts</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <Checkbox id="dsr-status" defaultChecked />
                <Label htmlFor="dsr-status" className="font-normal">
                  Status updates on my Data Subject Requests
                </Label>
              </div>
              <div className="flex items-center space-x-3">
                <Checkbox id="consent-confirm" defaultChecked />
                <Label htmlFor="consent-confirm" className="font-normal">
                  Confirmation when my consent is used by a new service
                </Label>
              </div>
              <div className="flex items-center space-x-3">
                <Checkbox id="security-alerts" defaultChecked />
                <Label htmlFor="security-alerts" className="font-normal">
                  Security alerts related to my account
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
