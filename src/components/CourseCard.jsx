import { Link } from "react-router-dom";
import { FiClock, FiUsers, FiStar } from "react-icons/fi";

export default function CourseCard({ course, to, footer }) {
  return (
    <div className="card overflow-hidden hover:shadow-md transition group">
      <Link to={to || "#"} className="block">
        <div className="aspect-video overflow-hidden bg-slate-100">
          <img src={course.thumbnail} alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition" />
        </div>
      </Link>
      <div className="p-4">
        <span className="badge bg-primary-50 text-primary-700">{course.category}</span>
        <Link to={to || "#"}>
          <h3 className="font-semibold mt-2 line-clamp-2 hover:text-primary-600">
            {course.title}
          </h3>
        </Link>
        <p className="text-sm text-slate-500 mt-1 line-clamp-2">{course.description}</p>
        <p className="text-xs text-slate-400 mt-2">By {course.instructor_name}</p>
        <div className="flex items-center gap-3 text-xs text-slate-500 mt-3">
          <span className="flex items-center gap-1"><FiClock /> {course.duration}</span>
          <span className="flex items-center gap-1"><FiUsers /> {course.students}</span>
          <span className="flex items-center gap-1 text-amber-500"><FiStar /> {course.rating}</span>
        </div>
        {footer && <div className="mt-4">{footer}</div>}
      </div>
    </div>
  );
}