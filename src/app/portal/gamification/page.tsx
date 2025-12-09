
"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getGamificationData } from "@/services/data";
import { Trophy, ListChecks, CheckCircle } from "lucide-react";
import { useEffect, useState } from "react";

type GamificationData = Awaited<ReturnType<typeof getGamificationData>>;

export default function GamificationPage() {
    const [data, setData] = useState<GamificationData | null>(null);

    useEffect(() => {
        getGamificationData().then(setData);
    }, []);

    if (!data) {
        return <div>Loading...</div>;
    }
    
    const { leaderboardData, checklistItems } = data;

    return (
        <div>
            <PageHeader
                title="Privacy Hub"
                description="Earn points, climb the leaderboard, and become a data privacy champion."
                backButtonHref="/portal"
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Trophy className="text-yellow-500"/> Leaderboard</CardTitle>
                            <CardDescription>See how you rank against other privacy-conscious users.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Rank</TableHead>
                                        <TableHead>User</TableHead>
                                        <TableHead className="text-right">Points</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {leaderboardData.map((user) => (
                                        <TableRow key={user.rank} className={user.name.includes("You") ? "bg-primary/10" : ""}>
                                            <TableCell className="font-bold text-lg">{user.rank}</TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-3">
                                                    <Avatar>
                                                        <AvatarImage src={user.avatar} alt={user.name} />
                                                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                                    </Avatar>
                                                    <span className="font-medium">{user.name}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-right font-bold">{user.points}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>
                <div className="lg:col-span-1">
                     <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><ListChecks /> Your Privacy Checklist</CardTitle>
                            <CardDescription>Complete tasks to earn points and secure your data.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {checklistItems.map((item) => (
                                <div key={item.id} className="flex items-center space-x-3 p-3 rounded-lg bg-muted/50">
                                    <Checkbox id={item.id} checked={item.completed} />
                                    <Label htmlFor={item.id} className={`flex-1 ${item.completed ? 'line-through text-muted-foreground' : ''}`}>
                                        {item.label}
                                    </Label>
                                    {item.completed && <CheckCircle className="h-5 w-5 text-green-500"/>}
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
