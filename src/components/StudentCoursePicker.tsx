import { useState } from "react";
import type { Student, Professor, Course } from "../models";
import { postData } from "../utils/api";

interface Props {
  student: Student;
  courses: Course[];
  professors: Professor[];
  onCreated: () => void; 
}

const StudentCoursePicker=({ student, courses, professors, onCreated }: Props) => {
  const [selectedCourse, setSelectedCourse] = useState<number | "">("");
  const [selectedProfessor, setSelectedProfessor] = useState<number | "">("");
  const [saving, setSaving] = useState(false);

  // فقط اساتیدی که این درس را دارند نشان داده می‌شوند:
  // const availableProfessors = selectedCourse
  //   ? professors.filter((p) => p.coursesids?.includes(Number(selectedCourse)))
  //   : professors;

  const handleSubmit = async () => {
    if (!selectedCourse || !selectedProfessor) {
      alert("لطفاً درس و استاد را انتخاب کن.");
      return;
    }

    const newEnrollment = {
      studentid: student.id,
      courseid: Number(selectedCourse),
      professorid: Number(selectedProfessor),
      grades: null, 
    };

    try {
      setSaving(true);
      await postData("http://localhost:3000/enrollments", newEnrollment);
      console.log("Enrollment created successfully, calling onCreated");
      
      onCreated();
      setSelectedCourse("");
      setSelectedProfessor("");
    } catch (err) {
      console.error("Failed to create enrollment:", err);
      alert("مشکل در ثبت رخ داد.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mt-6 p-4 border rounded bg-gray-50">
      <h4 className="font-semibold mb-3">افزودن درس برای {student.firstName} {student.lastName}</h4>

      <select
        className="w-full p-2 border rounded mb-3"
        value={selectedCourse}
        onChange={(e) => {
          setSelectedCourse(e.target.value === "" ? "" : Number(e.target.value));
          // setSelectedProfessor("");
        }}
      >
        <option value="">انتخاب درس...</option>
        {courses.map((c) => (
          <option key={c.id} value={c.id}>
            {c.title}
          </option>
        ))}
      </select>

      <select
        className="w-full p-2 border rounded mb-3"
        value={selectedProfessor}
        onChange={(e) => {
          setSelectedProfessor(e.target.value === "" ? "" : Number(e.target.value));
          // setSelectedCourse("");
        }}
      >
        <option value="">انتخاب استاد...</option>
{professors.map((p) => (
            <option key={p.id} value={p.id}>
            {p.firstName} {p.lastName} — {p.department}
          </option>
        ))}
      </select>

      <button
        onClick={handleSubmit}
        disabled={saving}
        className="w-full bg-indigo-600 text-white py-2 rounded disabled:opacity-60"
      >
        {saving ? "در حال ثبت..." : "ثبت"}
      </button>
    </div>
  );
}

export default StudentCoursePicker