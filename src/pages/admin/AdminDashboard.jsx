import { FiUsers, FiBookOpen, FiAward, FiTrendingUp } from "react-icons/fi";
import StatCard from "../../components/StatCard";
import { useAuth } from "../../context/AuthContext";
import { useCourses } from "../../context/CourseContext";

export default function AdminDashboard() {
  const { users } = useAuth();
  const { courses } = useCourses();

  const students = users.filter((u) => u.role === "student").length;
  const instructors = users.filter((u) => u.role === "instructor").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p className="text-slate-500">Platform overview and key metrics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={FiUsers} label="Total Users" value={users.length} color="primary" trend="+12% this month" />
        <StatCard icon={FiBookOpen} label="Courses" value={courses.length} color="green" trend="+3 new" />
        <StatCard icon={FiAward} label="Instructors" value={instructors} color="yellow" />
        <StatCard icon={FiTrendingUp} label="Students" value={students} color="red" trend="+8% growth" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <h3 className="font-semibold mb-4">Recent Users</h3>
          <ul className="space-y-3">
            {users.slice(0, 5).map((u) => (
              <li key={u.id} className="flex items-center gap-3">
                <img src={u.avatar} className="w-9 h-9 rounded-full" />
                <div className="flex-1">
                  <p className="font-medium text-sm">{u.name}</p>
                  <p className="text-xs text-slate-500">{u.email}</p>
                </div>
                <span className="badge bg-slate-100 text-slate-600 capitalize">{u.role}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="card p-5">
          <h3 className="font-semibold mb-4">Top Courses</h3>
          <ul className="space-y-3">
            {courses.slice(0, 5).map((c) => (
              <li key={c.id} className="flex items-center gap-3">
                <img src={c.thumbnail} className="w-12 h-12 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{c.title}</p>
                  <p className="text-xs text-slate-500">{c.students} students • ⭐ {c.rating}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}