import type { Enrollment, Student, Course, Professor } from "../models/index";

interface Props {
  professor: Professor;
  enrollments: Enrollment[];
  students: Student[];
  courses: Course[];
}

const ProfessorDetails=({ professor, enrollments, students, courses }: Props) =>{
  const profEnrollments = enrollments.filter(e => e.professorid === professor.id);

  const byCourse = profEnrollments.reduce<Record<number, Enrollment[]>>((acc, e) => {
    acc[e.courseid] = acc[e.courseid] ?? [];
    acc[e.courseid].push(e);
    return acc;
  }, {});

  return (
    <div className="p-6 bg-white shadow rounded mt-4">
      <h2 className="text-2xl font-bold mb-2">
        {professor.firstName} {professor.lastName}
      </h2>
      <p className="text-gray-600 mb-4">دپارتمان: {professor.department}</p>

      <h3 className="text-xl font-semibold mb-3">درس‌های ارائه‌شده و دانشجویان:</h3>

      {Object.keys(byCourse).length === 0 && (
        <p className="text-gray-500">این استاد هنوز درسی ارائه نکرده یا اطلاعات ثبت نشده.</p>
      )}

      {Object.entries(byCourse).map(([courseIdStr, enrollList]) => {
        const courseid = Number(courseIdStr);
        const course = courses.find(c => c.id === courseid);
        return (
          <div key={courseid} className="mb-4 p-3 border rounded bg-gray-50">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-bold">{course?.title ?? `Course #${courseid}`}</p>
                <p className="text-sm text-gray-600">{course?.code ?? ""}</p>
              </div>
              <div className="text-sm text-gray-500">{enrollList.length} دانشجویان</div>
            </div>

            <div className="mt-3 space-y-2">
              {enrollList.map(e => {
                const stu = students.find(s => s.id === e.studentid);
                return (
                  <div key={e.id} className="p-2 bg-white rounded shadow-xs flex justify-between items-center">
                    <div>
                      <div className="font-medium">{stu ? `${stu.firstName} ${stu.lastName}` : `Student #${e.studentid}`}</div>
                      <div className="text-xs text-gray-500">{stu?.studentNumber ?? ""}</div>
                    </div>

                    <div className="text-sm text-right">
                      <div className="text-gray-600"> نمره:</div>
                      <div className="mt-1">
                        {e.grades && e.grades.length ? (
                          e.grades.map((g, i) => (
                            <span key={i} className="inline-block mr-2 px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded">
                              {g}
                            </span>
                          ))
                        ) : (
                          <span className="text-gray-400">نمره‌ای ثبت نشده‌است.</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default ProfessorDetails