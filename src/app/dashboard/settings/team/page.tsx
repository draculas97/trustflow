
"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MoreHorizontal, PlusCircle, UserCog } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { getTeamSettings } from "@/services/data"

type TeamMember = Awaited<ReturnType<typeof getTeamSettings>>['teamMembers'][0];
type Permission = Awaited<ReturnType<typeof getTeamSettings>>['permissions'][0];

function EditRoleDialog({ member, permissions }: { member: TeamMember, permissions: Permission[] }) {
  const { toast } = useToast()
  const handleSave = () => {
    toast({
      title: "Permissions Updated",
      description: `Permissions for ${member.name} have been successfully updated.`,
    })
  }

  return (
    <Dialog>
      <DropdownMenuTrigger asChild>
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
          <UserCog className="mr-2 h-4 w-4" /> Edit Role
        </DropdownMenuItem>
      </DropdownMenuTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Permissions for {member.name}</DialogTitle>
          <DialogDescription>
            Customize the specific access rights for this team member. Changes will apply on their next login.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <p className="text-sm text-muted-foreground">Current Role: <span className="font-semibold text-foreground">{member.role}</span></p>
          <div className="grid grid-cols-2 gap-4">
            {permissions.map((permission) => (
              <div key={permission.id} className="flex items-center space-x-2">
                <Checkbox id={permission.id} />
                <Label htmlFor={permission.id}>{permission.label}</Label>
              </div>
            ))}
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline">Cancel</Button>
          <Button onClick={handleSave}>Save Permissions</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default function TeamSettingsPage() {
    const [teamData, setTeamData] = React.useState<{ teamMembers: TeamMember[], permissions: Permission[] } | null>(null);

    React.useEffect(() => {
        getTeamSettings().then(setTeamData);
    }, []);

    if (!teamData) {
        return <div>Loading...</div>;
    }

    const { teamMembers, permissions } = teamData;
    
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Team Management</CardTitle>
                    <CardDescription>Manage your team members and their roles.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex justify-end mb-4">
                        <Button><PlusCircle className="mr-2 h-4 w-4"/> Invite Member</Button>
                    </div>
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>User</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead>Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {teamMembers.map(member => (
                                <TableRow key={member.email}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Avatar>
                                                <AvatarImage src={member.avatar} alt={member.name} data-ai-hint="profile picture"/>
                                                <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <p className="font-medium">{member.name}</p>
                                                <p className="text-sm text-muted-foreground">{member.email}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>{member.role}</TableCell>
                                    <TableCell>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon"><MoreHorizontal /></Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                <EditRoleDialog member={member} permissions={permissions} />
                                                <DropdownMenuItem>Resend Invitation</DropdownMenuItem>
                                                <DropdownMenuSeparator />
                                                <DropdownMenuItem className="text-destructive">Remove from Team</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
