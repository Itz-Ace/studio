import { classes, getEnrolledStudents, attendanceLogs } from "@/lib/mock-data";
import LiveAttendanceClient from "./live-attendance-client";
import { notFound } from "next/navigation";

export default function LiveAttendancePage({ params }: { params: { classId: string } }) {
  const { classId } = params;
  const aClass = classes.find(c => c.id === classId);

  if (!aClass) {
    notFound();
  }

  const enrolledStudents = getEnrolledStudents(classId);
  const today = new Date().toISOString().split('T')[0];
  const currentLogs = attendanceLogs.filter(log => log.class_id === classId && log.timestamp.startsWith(today));
  
  const studentsWithStatus = enrolledStudents.map(student => {
    const log = currentLogs.find(l => l.student_id === student.id);
    return {
      ...student,
      status: log ? log.status : 'Absent',
      checkInTime: log ? new Date(log.timestamp).toLocaleTimeString() : null,
    };
  });

  return <LiveAttendanceClient aClass={aClass} initialStudents={studentsWithStatus} />;
}
