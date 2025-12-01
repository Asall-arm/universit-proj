import { useState } from "react";
import Navbar from "./components/Navbar";
import { useFetcher, deleteData, updateData } from "./utils/api";

import Professors from "./components/Professors";
import Students from "./components/Students";
import Courses from "./components/Courses";

import ProfessorDetails from "./components/ProfessorDetails";
import CourseDetails from "./components/CourseDetails";
import StudentDetails from "./components/StudentDetails";

import type { Student, Professor, Course, Enrollment } from "./models/index";

const App = () => {
const [active, setActive] = useState<"professors" | "courses" | "students">(
"professors"
);
const [selectedId, setSelectedId] = useState<number | null>(null);

// Search states
const [searchTerm, setSearchTerm] = useState("");
const [searchResults, setSearchResults] = useState<number[] | null>(null);

// Reset on tab switch
const handleSetActive = (
newActive: "professors" | "courses" | "students"
) => {
setActive(newActive);
setSelectedId(null);
setSearchTerm("");
setSearchResults(null);
};

// FETCHERS
const { data: students } = useFetcher<Student>(
"http://localhost:3000/students"
);
const { data: professors } = useFetcher<Professor>(
"http://localhost:3000/professors"
);
const { data: courses } = useFetcher<Course>(
"http://localhost:3000/courses"
);
const { data: enrollments, refetch: refetchEnrollments } =
useFetcher<Enrollment>("http://localhost:3000/enrollments");

if (!students || !professors || !courses || !enrollments) {
return <p className="p-6">Loading...</p>;
}

// ENROLLMENT HANDLERS
const handleCreateEnrollment = () => {
refetchEnrollments();
};

const handleDeleteEnrollment = async (enrollmentId: number) => {
try {
await deleteData(
`http://localhost:3000/enrollments/${enrollmentId}`
);
refetchEnrollments();
} catch (error) {
console.error("Error deleting enrollment:", error);
alert("عملیات حذف ناموفق بود.");
}
};

const handleUpdateEnrollment = async (
enrollmentId: number,
updatedFields: Partial<Enrollment>
) => {
try {
await updateData(
`http://localhost:3000/enrollments/${enrollmentId}`,
updatedFields
);
refetchEnrollments();
} catch (error) {
console.error("Error updating enrollment:", error);
alert("عملیات ویرایش ناموفق بود.");
}
};

// SEARCH — filter 
const handleSearch = () => {
if (!searchTerm.trim()) {
setSearchResults(null);
return;
}

if (active === "professors") {
const resultIds = professors
.filter((p) =>
`${p.firstName} ${p.lastName}`.includes(searchTerm)
)
.map((p) => p.id);
setSearchResults(resultIds);
}

if (active === "courses") {
const resultIds = courses
.filter((c) => c.title.includes(searchTerm))
.map((c) => c.id);
setSearchResults(resultIds);
}

if (active === "students") {
const resultIds = students
.filter((s) =>
`${s.firstName} ${s.lastName}`.includes(searchTerm)
)
.map((s) => s.id);
setSearchResults(resultIds);
}

setSelectedId(null); // prevent opening details
};

return (
  <div className="p-4">
    <Navbar
      active={active}
      setActive={handleSetActive}
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
      onSearch={handleSearch}
    />

    {/* ------------------ LISTS ------------------ */}
    {active === "professors" && !selectedId && (
      <Professors
        professors={
          searchResults
            ? professors.filter((p) => searchResults.includes(p.id))
            : professors
        }
        onSelect={setSelectedId}
      />
    )}

    {active === "courses" && !selectedId && (
      <Courses
        courses={
          searchResults
            ? courses.filter((c) => searchResults.includes(c.id))
            : courses
        }
        onSelect={setSelectedId}
      />
    )}

    {active === "students" && !selectedId && (
      <Students
        students={
          searchResults
            ? students.filter((s) => searchResults.includes(s.id))
            : students
        }
        onSelect={setSelectedId}
      />
    )}

    {/* ------------------ DETAILS ------------------ */}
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
        onDeleteEnrollment={handleDeleteEnrollment}
        onUpdateEnrollment={handleUpdateEnrollment}
      />
    )}
  </div>
);
};

export default App;