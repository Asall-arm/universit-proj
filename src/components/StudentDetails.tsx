import type { Enrollment, Student, Course, Professor } from "../models/index";
import StudentCoursePicker from "./StudentCoursePicker";

interface Props {
  student: Student;
  enrollments: Enrollment[];
  courses: Course[];
  professors: Professor[];
  // onCreateEnrollment: (newEnrollment:Omit<Enrollment, "id">) => void;
  onCreateEnrollment: () => void;
}

const StudentDetails=({ student, enrollments, courses, professors, onCreateEnrollment }: Props) => {
  const studentEnrollments = enrollments.filter(e => e.studentid === student.id);
  const allGrades = studentEnrollments.flatMap(e => e.grades ?? []);
  const avg = allGrades.length ? (allGrades.reduce((a, b) => a + b, 0) / allGrades.length) : 0;
  const min = allGrades.length ? Math.min(...allGrades) : 0;
  const max = allGrades.length ? Math.max(...allGrades) : 0;

  return (
    <div className="p-6 bg-white shadow rounded mt-4">
      <h2 className="text-2xl font-bold mb-1">{student.firstName} {student.lastName}</h2>
      <p className="text-gray-600 mb-4">شماره: {student.studentNumber}</p>

      <h3 className="text-xl font-semibold mb-3">درس‌ها و نمرات:</h3>

      {studentEnrollments.length === 0 && (
        <p className="text-gray-500">این دانشجو هنوز درسی برنداشته یا داده‌ای وجود ندارد.</p>
      )}

      <div className="space-y-3">
        {studentEnrollments.map(e => {
          const course = courses.find(c => c.id === e.courseid);
          return (
            <div key={e.id} className="p-3 bg-gray-50 border rounded flex justify-between items-center">
              <div>
                <div className="font-medium">{course?.title ?? `Course #${e.courseid}`}</div>
                <div className="text-xs text-gray-500">{course?.code ?? ""}</div>
              </div>

              <div className="text-right">
                {e.grades && e.grades.length ? (
                  e.grades.map((g, idx) => (
                    <span key={idx} className="inline-block mr-2 px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded">
                      {g}
                    </span>
                  ))
                ) : (
                  <span className="text-gray-400">هنوز نمره‌ای ثبت نشده‌است.</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {studentEnrollments.length > 0 && (
        <div className="mt-4 p-4 bg-indigo-50 rounded">
          <div className="font-semibold">معدل: {avg.toFixed(2)}</div>
          <div className="text-sm">بیشترین: {max}</div>
          <div className="text-sm">کمترین: {min}</div>
        </div>
      )}
      <StudentCoursePicker
  student={student}
  courses={courses}
  professors={professors}
  onCreated={onCreateEnrollment}
    //  => {
    // enrollments.push(newEnroll); 
  
/>

    </div>
  );
}
export default StudentDetails