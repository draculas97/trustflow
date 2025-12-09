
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
            Manage how you receive admin-level notifications.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Email Alerts</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <Checkbox id="system-health" defaultChecked />
                <Label htmlFor="system-health" className="font-normal">
                  System Health & Performance Alerts
                </Label>
              </div>
              <div className="flex items-center space-x-3">
                <Checkbox id="new-business" defaultChecked />
                <Label htmlFor="new-business" className="font-normal">
                  New Business Signups
                </Label>
              </div>
              <div className="flex items-center space-x-3">
                <Checkbox id="high-priority-ticket" defaultChecked />
                <Label htmlFor="high-priority-ticket" className="font-normal">
                  New High-Priority Support Tickets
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
