import { classes, users } from "@/lib/mock-data";
import AnalyticsClient from "./analytics-client";

export default function AnalyticsPage() {
  const instructorClasses = classes.filter(c => c.instructor_id === 'instr-1');

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold font-headline">Analytics & Reports</h1>
        <p className="text-muted-foreground">Analyze attendance trends and student performance.</p>
      </header>
      <AnalyticsClient classes={instructorClasses} allStudents={users.filter(u => u.role === 'Student')} />
    </div>
  );
}
