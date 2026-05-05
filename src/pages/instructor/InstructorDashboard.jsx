import { FiBookOpen, FiUsers, FiDollarSign, FiStar } from "react-icons/fi";
import StatCard from "../../components/StatCard";
import CourseCard from "../../components/CourseCard";
import { useAuth } from "../../context/AuthContext";
import { useCourses } from "../../context/CourseContext";

export default function InstructorDashboard() {
  const { user } = useAuth();
  const { courses } = useCourses();
  const myCourses = courses.filter((c) => c.instructor_id === user.id || c.instructorName === user.name);
  const totalStudents = myCourses.reduce((a, c) => a + (c.students || 0), 0);
  const revenue = myCourses.reduce((a, c) => a + c.price * (c.students || 0), 0);
  const avgRating = myCourses.length
    ? (myCourses.reduce((a, c) => a + (c.rating || 0), 0) / myCourses.length).toFixed(1) : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Welcome back, {user.name}! 👋</h1>
        <p className="text-slate-500">Here's how your courses are performing.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={FiBookOpen} label="My Courses" value={myCourses.length} color="primary" />
        <StatCard icon={FiUsers} label="Total Students" value={totalStudents} color="green" />
        <StatCard icon={FiDollarSign} label="Revenue" value={`$${revenue.toLocaleString()}`} color="yellow" />
        <StatCard icon={FiStar} label="Avg Rating" value={avgRating} color="red" />
      </div>

      <div>
        <h3 className="font-semibold mb-3">Your Courses</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {myCourses.map((c) => (
            <CourseCard key={c.id} course={c} to={`/instructor/courses/${c.id}/lessons`} />
          ))}
          {myCourses.length === 0 && (
            <p className="text-slate-400 col-span-full text-center py-12">No courses yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}