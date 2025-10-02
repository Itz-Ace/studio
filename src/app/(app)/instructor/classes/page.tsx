import { classes, getEnrolledStudents } from "@/lib/mock-data";
import ClassManagementClient from "./class-management-client";

export default function ClassManagementPage() {
  const instructorClasses = classes
    .filter((c) => c.instructor_id === 'instr-1')
    .map(c => ({
      ...c,
      studentCount: getEnrolledStudents(c.id).length,
    }));

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold font-headline">Class Management</h1>
        <p className="text-muted-foreground">Create, view, and manage your classes.</p>
      </header>
      <ClassManagementClient initialClasses={instructorClasses} />
    </div>
  );
}
