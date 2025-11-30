import type { Enrollment, Course } from "../models/index";

const avg=(arr: number[]): number =>{
  if (!arr || arr.length === 0) return 0;
  const sum = arr.reduce((s, v) => s + v, 0);
  return +(sum / arr.length);
}

const studentAverage=(studentid: number, enrollments: Enrollment[]): number =>{
  const my = enrollments.filter(e => e.studentid === studentid);
  if (my.length === 0) return 0;
  const allGrades = my.flatMap(e => e.grades);
  return avg(allGrades);
}

const courseAverage=(courseid: number, enrollments: Enrollment[]): number => {
  const arr = enrollments.filter(e => e.courseid === courseid);
  if (arr.length === 0) return 0;
  const perEnrollmentAvg = arr.map(e => avg(e.grades));
  return avg(perEnrollmentAvg);
}

const highestAvgCourse=(enrollments: Enrollment[], courses: Course[]) =>{
  let best = { courseid: -1, avg: -1 };
  for (const c of courses) {
    const a = courseAverage(c.id, enrollments);
    if (a > best.avg) best = { courseid: c.id, avg: a };
  }
  return best;
}

export default {avg,studentAverage, courseAverage, highestAvgCourse}