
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
            Manage how you receive notifications from Stacia TrustFlow.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Email Notifications</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <Checkbox id="dsr-updates" defaultChecked />
                <Label htmlFor="dsr-updates" className="font-normal">
                  DSR Updates
                </Label>
              </div>
              <div className="flex items-center space-x-3">
                <Checkbox id="policy-changes" defaultChecked />
                <Label htmlFor="policy-changes" className="font-normal">
                  Policy Changes
                </Label>
              </div>
              <div className="flex items-center space-x-3">
                <Checkbox id="security-alerts" />
                <Label htmlFor="security-alerts" className="font-normal">
                  Security Alerts
                </Label>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Push Notifications</h3>
             <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <Checkbox id="push-all" />
                <Label htmlFor="push-all" className="font-normal">
                  Everything
                </Label>
              </div>
              <div className="flex items-center space-x-3">
                <Checkbox id="push-mentions" defaultChecked/>
                <Label htmlFor="push-mentions" className="font-normal">
                    Mentions & Comments
                </Label>
              </div>
              <div className="flex items-center space-x-3">
                <Checkbox id="push-none" />
                <Label htmlFor="push-none" className="font-normal">
                  Nothing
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
