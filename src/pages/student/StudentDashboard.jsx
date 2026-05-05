import { Link } from "react-router-dom";
import { FiBookOpen, FiAward, FiTrendingUp, FiClock } from "react-icons/fi";
import StatCard from "../../components/StatCard";
import { useCourses } from "../../context/CourseContext";
import { useQuizzes } from "../../context/QuizContext";
import { useAuth } from "../../context/AuthContext";

export default function StudentDashboard() {
  const { user } = useAuth();
  const { courses, myEnrollments } = useCourses();
  const { myResults } = useQuizzes();

  const enrolls = myEnrollments();
  const myCourses = enrolls.map((e) => ({
    ...courses.find((c) => c.id === e.courseId), progress: e.progress,
  })).filter((c) => c.id);

  const avgProgress = enrolls.length
    ? Math.round(enrolls.reduce((a, e) => a + e.progress, 0) / enrolls.length) : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Hello, {user.name}! 🎓</h1>
        <p className="text-slate-500">Continue learning where you left off.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={FiBookOpen} label="Enrolled Courses" value={enrolls.length} color="primary" />
        <StatCard icon={FiTrendingUp} label="Avg Progress" value={`${avgProgress}%`} color="green" />
        <StatCard icon={FiAward} label="Quiz Attempts" value={myResults().length} color="yellow" />
        <StatCard icon={FiClock} label="Hours Learned" value={`${enrolls.length * 5}h`} color="red" />
      </div>

      <div>
        <h3 className="font-semibold mb-3">Continue Learning</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {myCourses.map((c) => (
            <Link key={c.id} to={`/student/courses/${c.id}`} className="card overflow-hidden hover:shadow-md transition">
              <div className="aspect-video bg-slate-100">
                <img src={c.thumbnail} className="w-full h-full object-cover" />
              </div>
              <div className="p-4">
                <h4 className="font-semibold line-clamp-1">{c.title}</h4>
                <p className="text-xs text-slate-500 mt-1">{c.instructorName}</p>
                <div className="mt-3">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-500">Progress</span>
                    <span className="font-medium text-primary-600">{c.progress}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full">
                    <div className="h-full bg-primary-600 rounded-full" style={{ width: `${c.progress}%` }} />
                  </div>
                </div>
              </div>
            </Link>
          ))}
          {myCourses.length === 0 && (
            <div className="col-span-full text-center py-12 card">
              <p className="text-slate-400 mb-3">You haven't enrolled in any courses yet.</p>
              <Link to="/student/courses" className="btn-primary">Browse Courses</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}