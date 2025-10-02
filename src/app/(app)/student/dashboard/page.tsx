import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { classes, enrollments, getInstructorName } from "@/lib/mock-data";
import { ArrowRight, BookOpen } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function StudentDashboard() {
  const studentEnrollments = enrollments.filter(e => e.student_id === 'stu-1');
  const enrolledClasses = classes.filter(c => studentEnrollments.some(e => e.class_id === c.id));
  const overallAttendance = 85; // Mock data

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, Alice. Here's your attendance summary.</p>
      </header>

      <Card className="max-w-sm">
        <CardHeader>
          <CardTitle>Overall Attendance</CardTitle>
          <CardDescription>Across all your classes.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-5xl font-bold text-primary">{overallAttendance}%</div>
        </CardContent>
      </Card>
      
      <div>
        <h2 className="text-2xl font-bold font-headline mb-4">Your Enrolled Classes</h2>
        <div className="space-y-4">
          {enrolledClasses.map(cls => (
            <Link key={cls.id} href={`/student/classes/${cls.id}`} className="block">
              <Card className="hover:border-primary transition-colors">
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>{cls.class_name}</CardTitle>
                        <CardDescription>
                            {cls.class_code} - Dr. {getInstructorName(cls.instructor_id)}
                        </CardDescription>
                    </div>
                    <ArrowRight className="text-muted-foreground" />
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
