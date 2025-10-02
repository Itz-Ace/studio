"use client";

import { useState } from "react";
import type { Class, User } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LabelList } from 'recharts';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const attendanceHistory = [
  { session: "Sess. 1", attendance: 95 },
  { session: "Sess. 2", attendance: 88 },
  { session: "Sess. 3", attendance: 92 },
  { session: "Sess. 4", attendance: 75 },
  { session: "Sess. 5", attendance: 85 },
  { session: "Sess. 6", attendance: 98 },
  { session: "Sess. 7", attendance: 100 },
  { session: "Sess. 8", attendance: 91 },
  { session: "Sess. 9", attendance: 82 },
  { session: "Sess. 10", attendance: 93 },
];

const truancyRiskStudentsData = [
    { id: 'stu-4', name: 'Diana Miller', attendance: 68, avatarUrl: 'https://picsum.photos/seed/104/100/100' },
    { id: 'stu-3', name: 'Charlie Brown', attendance: 71, avatarUrl: 'https://picsum.photos/seed/103/100/100' },
];


export default function AnalyticsClient({ classes, allStudents }: { classes: Class[], allStudents: User[] }) {
  const [selectedClassId, setSelectedClassId] = useState(classes[0]?.id || "");
  const [truancyRiskStudents, setTruancyRiskStudents] = useState(truancyRiskStudentsData);

  const handleClassChange = (classId: string) => {
    setSelectedClassId(classId);
    // In a real app, you would fetch new data here
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <label htmlFor="class-select" className="text-sm font-medium">Select Class:</label>
        <Select value={selectedClassId} onValueChange={handleClassChange}>
          <SelectTrigger className="w-[280px]" id="class-select">
            <SelectValue placeholder="Select a class" />
          </SelectTrigger>
          <SelectContent>
            {classes.map(c => (
              <SelectItem key={c.id} value={c.id}>{c.class_name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Attendance Percentage (Last 10 Sessions)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
                <XAxis dataKey="session" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" unit="%" />
                <Tooltip
                  cursor={{ fill: 'hsl(var(--accent))' }}
                  contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}
                />
                <Bar dataKey="attendance" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]}>
                    <LabelList dataKey="attendance" position="top" formatter={(value: number) => `${value}%`} className="fill-foreground" />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Truancy Risk Students (&lt; 75% Attendance)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead className="text-right">Overall Attendance</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {truancyRiskStudents.map(student => (
                  <TableRow key={student.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                         <Avatar>
                           <AvatarImage src={student.avatarUrl} alt={student.name} data-ai-hint="person face" />
                           <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                         </Avatar>
                         <span className="font-medium">{student.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right font-mono text-red-400">{student.attendance}%</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
