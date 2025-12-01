import type { Enrollment, Student, Course, Professor } from "../models/index";

interface Props {
  course: Course;
  enrollments: Enrollment[];
  students: Student[];
  professors?: Professor[]; 
}

const CourseDetails=({ course, enrollments, students, professors }: Props)=> {
  const courseEnrollments = enrollments.filter(e => e.courseid === course.id);

  return (
    <div className="p-6 bg-white shadow rounded mt-4">
      <h2 className="text-2xl font-bold mb-1">{course.title}</h2>
      <p className="text-gray-600 mb-4">{course.code} • {course.credits} واحد</p>

      <h3 className="text-xl font-semibold mb-3">دانشجویان و نمرات:</h3>

      {courseEnrollments.length === 0 && (
        <p className="text-gray-500">هیچ دانشجویی این درس را انتخاب نکرده یا داده‌ای وجود ندارد.</p>
      )}

      <div className="space-y-3">
        {courseEnrollments.map(e => {
          const stu = students.find(s => s.id === e.studentid);
          const prof = professors?.find(p => p.id === e.professorid);
          return (
            <div key={e.id} className="p-3 bg-gray-50 border rounded flex justify-between items-center">
              <div>
                <div className="font-medium">{stu ? `${stu.firstName} ${stu.lastName}` : `Student #${e.studentid}`}</div>
                <div className="text-xs text-gray-500">{stu?.studentNumber ?? ""}</div>
                {prof && <div className="text-xs text-gray-500">Professor: {prof.firstName} {prof.lastName}</div>}
              </div>

              <div className="text-right">
                {e.grades ? (
                          (
                            <span className="inline-block mr-2 px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded">
                              {e.grades}
                            </span>
                          )
                ) : (
                  <span className="text-gray-400">نمره‌ای ثبت نشده‌است</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default CourseDetails