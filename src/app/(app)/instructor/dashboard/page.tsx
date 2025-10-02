import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { classes, getEnrolledStudents } from "@/lib/mock-data";
import { ArrowRight, Users } from "lucide-react";

export default function InstructorDashboard() {
  const instructorClasses = classes.filter(c => c.instructor_id === 'instr-1');

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, Dr. Reed. Here are your classes.</p>
      </header>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {instructorClasses.map((cls) => {
          const studentCount = getEnrolledStudents(cls.id).length;
          return (
            <Card key={cls.id}>
              <CardHeader>
                <CardTitle>{cls.class_name}</CardTitle>
                <CardDescription>{cls.class_code}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-muted-foreground">
                  <Users className="h-4 w-4 mr-2" />
                  <span>{studentCount} Students Enrolled</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild variant="secondary" className="w-full">
                  <Link href={`/instructor/classes/${cls.id}`}>
                    View Live Attendance <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
