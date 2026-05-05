import { createContext, useContext, useEffect, useState } from "react";
import { courseService } from "../services/courseService";
import { useAuth } from "./AuthContext";

const CourseContext = createContext();
export const useCourses = () => useContext(CourseContext);

export function CourseProvider({ children }) {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [lessonsByCourse, setLessonsByCourse] = useState({});
  const [loading, setLoading] = useState(false);

  const fetchCourses = async () => {
    setLoading(true);
    try { setCourses(await courseService.getAll()); }
    catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const fetchEnrollments = async () => {
    try { setEnrollments(await courseService.myEnrollments()); }
    catch (e) { console.error(e); }
  };

  useEffect(() => {
    if (user) {
      fetchCourses();
      if (user.role === "student") fetchEnrollments();
    }
  }, [user?.id]);

  // Course CRUD
  const addCourse = async (data) => {
    const c = await courseService.create(data);
    setCourses((p) => [c, ...p]);
    return c;
  };
  const updateCourse = async (id, data) => {
    const c = await courseService.update(id, data);
    setCourses((p) => p.map((x) => (x.id === id ? c : x)));
  };
  const deleteCourse = async (id) => {
    await courseService.remove(id);
    setCourses((p) => p.filter((x) => x.id !== id));
  };

  // Lessons
  const fetchLessons = async (courseId) => {
    const data = await courseService.getLessons(courseId);
    setLessonsByCourse((p) => ({ ...p, [courseId]: data }));
    return data;
  };
  const getLessons = (courseId) => lessonsByCourse[courseId] || [];

  const addLesson = async (courseId, lesson) => {
    const l = await courseService.addLesson(courseId, lesson);
    setLessonsByCourse((p) => ({ ...p, [courseId]: [...(p[courseId] || []), l] }));
  };
  const updateLesson = async (courseId, lessonId, patch) => {
    const l = await courseService.updateLesson(lessonId, patch);
    setLessonsByCourse((p) => ({
      ...p,
      [courseId]: p[courseId].map((x) => (x.id === lessonId ? l : x)),
    }));
  };
  const deleteLesson = async (courseId, lessonId) => {
    await courseService.removeLesson(lessonId);
    setLessonsByCourse((p) => ({
      ...p,
      [courseId]: p[courseId].filter((x) => x.id !== lessonId),
    }));
  };

  // Enrollment
  const enroll = async (courseId) => {
    await courseService.enroll(courseId);
    await fetchEnrollments();
  };
  const isEnrolled = (courseId) => enrollments.some((e) => e.course_id === courseId);
  const myEnrollments = () =>
    enrollments.map((e) => ({
      courseId: e.course_id,
      progress: e.progress,
      completedLessons: e.completed_lessons || [],
    }));

  const completeLesson = async (courseId, lessonId) => {
    await courseService.completeLesson(courseId, lessonId);
    await fetchEnrollments();
  };

  return (
    <CourseContext.Provider value={{
      courses, loading, fetchCourses,
      addCourse, updateCourse, deleteCourse,
      getLessons, fetchLessons, addLesson, updateLesson, deleteLesson,
      enroll, isEnrolled, myEnrollments, completeLesson,
    }}>
      {children}
    </CourseContext.Provider>
  );
}