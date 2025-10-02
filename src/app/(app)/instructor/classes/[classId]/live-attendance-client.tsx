"use client";

import { useState, useMemo } from 'react';
import type { Class, User } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { StatCard } from '@/components/ui/stat-card';
import { Check, X, Clock, Users, CalendarPlus } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';

type StudentWithStatus = User & {
  status: 'Present' | 'Absent' | 'Late';
  checkInTime: string | null;
};

type LiveAttendanceClientProps = {
  aClass: Class;
  initialStudents: StudentWithStatus[];
};

export default function LiveAttendanceClient({ aClass, initialStudents }: LiveAttendanceClientProps) {
  const [students, setStudents] = useState<StudentWithStatus[]>(initialStudents);
  const { toast } = useToast();

  const { presentCount, absentCount, lateCount } = useMemo(() => {
    return students.reduce((acc, student) => {
      if (student.status === 'Present') acc.presentCount++;
      else if (student.status === 'Absent') acc.absentCount++;
      else if (student.status === 'Late') acc.lateCount++;
      return acc;
    }, { presentCount: 0, absentCount: 0, lateCount: 0 });
  }, [students]);

  const handleNewSession = () => {
    setStudents(students.map(s => ({ ...s, status: 'Absent', checkInTime: null })));
    toast({
      title: "New Session Started",
      description: `Attendance has been reset for ${aClass.class_name}.`,
    });
  };

  const getStatusBadge = (status: StudentWithStatus['status']) => {
    switch (status) {
      case 'Present':
        return <Badge variant="default" className="bg-green-600">Present</Badge>;
      case 'Absent':
        return <Badge variant="destructive">Absent</Badge>;
      case 'Late':
        return <Badge variant="secondary" className="bg-yellow-500 text-black">Late</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-headline">{aClass.class_name}</h1>
          <p className="text-muted-foreground">Live Attendance for {new Date().toLocaleDateString()}</p>
        </div>
        <Button onClick={handleNewSession}>
          <CalendarPlus className="mr-2 h-4 w-4" />
          Start New Attendance Session
        </Button>
      </header>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Enrolled" value={students.length} icon={Users} />
        <StatCard title="Present" value={presentCount} icon={Check} className="[&>div:first-child>svg]:text-green-500" />
        <StatCard title="Absent" value={absentCount} icon={X} className="[&>div:first-child>svg]:text-red-500" />
        <StatCard title="Late" value={lateCount} icon={Clock} className="[&>div:first-child>svg]:text-yellow-500" />
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Check-in Time</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {students.map(student => (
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
                <TableCell>{getStatusBadge(student.status)}</TableCell>
                <TableCell>{student.checkInTime || 'N/A'}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
