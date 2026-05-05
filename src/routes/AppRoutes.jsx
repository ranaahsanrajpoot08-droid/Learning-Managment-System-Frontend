import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/Login";
import Register from "../pages/Register";   // ✅ ADD THIS
import NotFound from "../pages/NotFound";
import DashboardLayout from "../layouts/DashboardLayout";
import ProtectedRoute from "./ProtectedRoute";

import AdminDashboard from "../pages/admin/AdminDashboard";
import ManageUsers from "../pages/admin/ManageUsers";
import ManageCourses from "../pages/admin/ManageCourses";

import InstructorDashboard from "../pages/instructor/InstructorDashboard";
import InstructorCourses from "../pages/instructor/InstructorCourses";
import LessonManager from "../pages/instructor/LessonManager";
import QuizBuilder from "../pages/instructor/QuizBuilder";

import StudentDashboard from "../pages/student/StudentDashboard";
import BrowseCourses from "../pages/student/BrowseCourses";
import CourseDetails from "../pages/student/CourseDetails";
import LessonViewer from "../pages/student/LessonViewer";
import QuizAttempt from "../pages/student/QuizAttempt";
import Results from "../pages/student/Results";

import { useAuth } from "../context/AuthContext";

function RoleRedirect() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={`/${user.role}/dashboard`} replace />;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<RoleRedirect />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />  {/* ✅ ADD THIS */}

      {/* ADMIN */}
      <Route element={<ProtectedRoute allow={["admin"]}><DashboardLayout /></ProtectedRoute>}>
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<ManageUsers />} />
        <Route path="/admin/courses" element={<ManageCourses />} />
      </Route>

      {/* INSTRUCTOR */}
      <Route element={<ProtectedRoute allow={["instructor"]}><DashboardLayout /></ProtectedRoute>}>
        <Route path="/instructor/dashboard" element={<InstructorDashboard />} />
        <Route path="/instructor/courses" element={<InstructorCourses />} />
        <Route path="/instructor/courses/:id/lessons" element={<LessonManager />} />
        <Route path="/instructor/quizzes" element={<QuizBuilder />} />
      </Route>

      {/* STUDENT */}
      <Route element={<ProtectedRoute allow={["student"]}><DashboardLayout /></ProtectedRoute>}>
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/courses" element={<BrowseCourses />} />
        <Route path="/student/courses/:id" element={<CourseDetails />} />
        <Route path="/student/courses/:id/lesson/:lessonId" element={<LessonViewer />} />
        <Route path="/student/quiz/:id" element={<QuizAttempt />} />
        <Route path="/student/results" element={<Results />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}