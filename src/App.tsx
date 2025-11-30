import { useState } from "react";
import Navbar from "./components/Navbar";
import { useFetcher } from "./utils/api";

import Professors from "./components/Professors";
import Students from "./components/Students";
import Courses from "./components/Courses";

import ProfessorDetails from "./components/ProfessorDetails";
import CourseDetails from "./components/CourseDetails";
import StudentDetails from "./components/StudentDetails";

import type { Student, Professor, Course, Enrollment } from "./models/index";

const App = () => {
  const [active, setActive] = useState<"professors" | "courses" | "students">("professors");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const { data: students } =
    useFetcher<Student>("http://localhost:3000/students");

  const { data: professors } =
    useFetcher<Professor>("http://localhost:3000/professors");

  const { data: courses } =
    useFetcher<Course>("http://localhost:3000/courses");

  const { data: enrollments, refetch: refetchEnrollments } =
    useFetcher<Enrollment>("http://localhost:3000/enrollments");

  if (!students || !professors || !courses || !enrollments) {
    return <p className="p-6">Loading...</p>;
  }

  // -----------------------------
  // CREATE ENROLLMENT HANDLER
  // -----------------------------
  const handleCreateEnrollment = async () => {
    // await postData("http://localhost:3000/enrollments", refetchEnrollments);
    refetchEnrollments();
  };


    const handleSearch = () => {
    if (!searchTerm.trim()) return;

    if (active === "professors") {
      const found = professors.find((p) =>
        (`${p.firstName} ${p.lastName}`).includes(searchTerm)
      );
      setSelectedId(found?.id || null);
    }

    if (active === "courses") {
      const found = courses.find((c) => c.title.includes(searchTerm));
      setSelectedId(found?.id || null);
    }

    if (active === "students") {
      const found = students.find((s) =>
        (`${s.firstName} ${s.lastName}`).includes(searchTerm)
      );
      setSelectedId(found?.id || null);
    }
  };

  return (
    <div className="p-4">
      <Navbar
        active={active}
        setActive={setActive}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onSearch={handleSearch}
      />

      {/* Lists */}
      {active === "professors" && !selectedId && (
        <Professors professors={professors} onSelect={setSelectedId} />
      )}

      {active === "courses" && !selectedId && (
        <Courses courses={courses} onSelect={setSelectedId} />
      )}

      {active === "students" && !selectedId && (
        <Students students={students} onSelect={setSelectedId} />
      )}

      {/* Details */}
      {selectedId && active === "professors" && (
        <ProfessorDetails
          professor={professors.find((p) => p.id === selectedId)!}
          enrollments={enrollments}
          students={students}
          courses={courses}
        />
      )}

      {selectedId && active === "courses" && (
        <CourseDetails
          course={courses.find((c) => c.id === selectedId)!}
          enrollments={enrollments}
          students={students}
        />
      )}

      {selectedId && active === "students" && (
        <StudentDetails
          student={students.find((s) => s.id === selectedId)!}
          enrollments={enrollments}
          courses={courses}
          professors={professors}
          onCreateEnrollment={handleCreateEnrollment}  
        />
      )}
    </div>
  );
};

export default App;
