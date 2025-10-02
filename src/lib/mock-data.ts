export type User = {
  id: string;
  email: string;
  role: 'Instructor' | 'Student';
  name: string;
  avatarUrl?: string;
  biometric_id?: string;
};

export type Class = {
  id: string;
  class_code: string;
  class_name: string;
  instructor_id: string;
  geofence_lat?: number;
  geofence_lon?: number;
  geofence_radius_meters?: number;
};

export type Enrollment = {
  student_id: string;
  class_id: string;
};

export type AttendanceLog = {
  id: string;
  student_id: string;
  class_id: string;
  timestamp: string;
  checkin_method: 'Face' | 'GPS' | 'Manual' | 'Acoustic';
  status: 'Present' | 'Late' | 'Absent';
};

export const users: User[] = [
  { id: 'instr-1', email: 'instructor@example.com', role: 'Instructor', name: 'Dr. Evelyn Reed' },
  { id: 'stu-1', email: 'student1@example.com', role: 'Student', name: 'Alice Johnson', avatarUrl: 'https://picsum.photos/seed/101/100/100' },
  { id: 'stu-2', email: 'student2@example.com', role: 'Student', name: 'Bob Williams', avatarUrl: 'https://picsum.photos/seed/102/100/100' },
  { id: 'stu-3', email: 'student3@example.com', role: 'Student', name: 'Charlie Brown', avatarUrl: 'https://picsum.photos/seed/103/100/100' },
  { id: 'stu-4', email: 'student4@example.com', role: 'Student', name: 'Diana Miller', avatarUrl: 'https://picsum.photos/seed/104/100/100' },
  { id: 'stu-5', email: 'student5@example.com', role: 'Student', name: 'Ethan Davis', avatarUrl: 'https://picsum.photos/seed/105/100/100' },
  { id: 'stu-6', email: 'student6@example.com', role: 'Student', name: 'Fiona Garcia', avatarUrl: 'https://picsum.photos/seed/106/100/100' },
];

export const classes: Class[] = [
  { id: 'class-1', class_code: 'CS101', class_name: 'Introduction to Computer Science', instructor_id: 'instr-1', geofence_lat: 34.0522, geofence_lon: -118.2437, geofence_radius_meters: 100 },
  { id: 'class-2', class_code: 'PHY203', class_name: 'Modern Physics', instructor_id: 'instr-1', geofence_lat: 34.0522, geofence_lon: -118.2437, geofence_radius_meters: 150 },
  { id: 'class-3', class_code: 'ENG330', class_name: 'Shakespearean Literature', instructor_id: 'instr-1' },
];

export const enrollments: Enrollment[] = [
  { class_id: 'class-1', student_id: 'stu-1' },
  { class_id: 'class-1', student_id: 'stu-2' },
  { class_id: 'class-1', student_id: 'stu-3' },
  { class_id: 'class-1', student_id: 'stu-4' },
  { class_id: 'class-1', student_id: 'stu-5' },
  { class_id: 'class-1', student_id: 'stu-6' },
  { class_id: 'class-2', student_id: 'stu-1' },
  { class_id: 'class-2', student_id: 'stu-3' },
  { class_id: 'class-2', student_id: 'stu-5' },
  { class_id: 'class-3', student_id: 'stu-2' },
  { class_id: 'class-3', student_id: 'stu-4' },
  { class_id: 'class-3', student_id: 'stu-6' },
];

export const attendanceLogs: AttendanceLog[] = [
  // Class 1 logs
  { id: 'att-1', class_id: 'class-1', student_id: 'stu-1', timestamp: new Date(Date.now() - 10 * 60000).toISOString(), status: 'Present', checkin_method: 'Face' },
  { id: 'att-2', class_id: 'class-1', student_id: 'stu-2', timestamp: new Date(Date.now() - 5 * 60000).toISOString(), status: 'Present', checkin_method: 'GPS' },
  { id: 'att-3', class_id: 'class-1', student_id: 'stu-3', timestamp: new Date(Date.now() - 1 * 60000).toISOString(), status: 'Late', checkin_method: 'Manual' },
  // stu-4 is absent
  { id: 'att-4', class_id: 'class-1', student_id: 'stu-5', timestamp: new Date(Date.now() - 2 * 60000).toISOString(), status: 'Present', checkin_method: 'Face' },

  // Historical data for analytics
  // Session 1 (stu-4 absent)
  { id: 'hist-1-1', class_id: 'class-1', student_id: 'stu-1', timestamp: new Date(new Date().setDate(new Date().getDate() - 1)).toISOString(), status: 'Present', checkin_method: 'Face' },
  { id: 'hist-1-2', class_id: 'class-1', student_id: 'stu-2', timestamp: new Date(new Date().setDate(new Date().getDate() - 1)).toISOString(), status: 'Present', checkin_method: 'GPS' },
  { id: 'hist-1-3', class_id: 'class-1', student_id: 'stu-3', timestamp: new Date(new Date().setDate(new Date().getDate() - 1)).toISOString(), status: 'Present', checkin_method: 'Manual' },
  { id: 'hist-1-5', class_id: 'class-1', student_id: 'stu-5', timestamp: new Date(new Date().setDate(new Date().getDate() - 1)).toISOString(), status: 'Present', checkin_method: 'Face' },
  { id: 'hist-1-6', class_id: 'class-1', student_id: 'stu-6', timestamp: new Date(new Date().setDate(new Date().getDate() - 1)).toISOString(), status: 'Present', checkin_method: 'Face' },
  
  // Session 2 (stu-4, stu-3 absent)
  { id: 'hist-2-1', class_id: 'class-1', student_id: 'stu-1', timestamp: new Date(new Date().setDate(new Date().getDate() - 2)).toISOString(), status: 'Present', checkin_method: 'Face' },
  { id: 'hist-2-2', class_id: 'class-1', student_id: 'stu-2', timestamp: new Date(new Date().setDate(new Date().getDate() - 2)).toISOString(), status: 'Present', checkin_method: 'GPS' },
  { id: 'hist-2-5', class_id: 'class-1', student_id: 'stu-5', timestamp: new Date(new Date().setDate(new Date().getDate() - 2)).toISOString(), status: 'Present', checkin_method: 'Face' },
  { id: 'hist-2-6', class_id: 'class-1', student_id: 'stu-6', timestamp: new Date(new Date().setDate(new Date().getDate() - 2)).toISOString(), status: 'Present', checkin_method: 'Face' },

  // ... more historical data to make graph interesting
  { id: 'hist-3-1', class_id: 'class-1', student_id: 'stu-1', timestamp: new Date(new Date().setDate(new Date().getDate() - 3)).toISOString(), status: 'Present', checkin_method: 'Face' },
  { id: 'hist-3-2', class_id: 'class-1', student_id: 'stu-2', timestamp: new Date(new Date().setDate(new Date().getDate() - 3)).toISOString(), status: 'Present', checkin_method: 'GPS' },
  { id: 'hist-3-3', class_id: 'class-1', student_id: 'stu-3', timestamp: new Date(new Date().setDate(new Date().getDate() - 3)).toISOString(), status: 'Present', checkin_method: 'Manual' },
  { id: 'hist-3-4', class_id: 'class-1', student_id: 'stu-4', timestamp: new Date(new Date().setDate(new Date().getDate() - 3)).toISOString(), status: 'Present', checkin_method: 'Face' },
  { id: 'hist-3-5', class_id: 'class-1', student_id: 'stu-5', timestamp: new Date(new Date().setDate(new Date().getDate() - 3)).toISOString(), status: 'Present', checkin_method: 'Face' },
  { id: 'hist-3-6', class_id: 'class-1', student_id: 'stu-6', timestamp: new Date(new Date().setDate(new Date().getDate() - 3)).toISOString(), status: 'Present', checkin_method: 'Face' },
];

export const getInstructorName = (instructorId: string) => {
  return users.find(u => u.id === instructorId && u.role === 'Instructor')?.name || 'Unknown Instructor';
};

export const getStudentName = (studentId: string) => {
  return users.find(u => u.id === studentId && u.role === 'Student')?.name || 'Unknown Student';
};

export const getEnrolledStudents = (classId: string) => {
  const studentIds = enrollments.filter(e => e.class_id === classId).map(e => e.student_id);
  return users.filter(u => studentIds.includes(u.id));
};
