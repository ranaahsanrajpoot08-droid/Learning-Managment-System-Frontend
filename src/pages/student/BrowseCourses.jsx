import { useMemo, useState } from "react";
import CourseCard from "../../components/CourseCard";
import { useCourses } from "../../context/CourseContext";
import { FiSearch } from "react-icons/fi";

export default function BrowseCourses() {
  const { courses } = useCourses();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");

  const categories = ["All", ...new Set(courses.map((c) => c.category))];

  const filtered = useMemo(() => courses.filter((c) =>
    (cat === "All" || c.category === cat) &&
    c.title.toLowerCase().includes(q.toLowerCase())
  ), [courses, q, cat]);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Browse Courses</h1>
        <p className="text-slate-500">Discover courses to grow your skills.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input className="input pl-10" placeholder="Search courses..." value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {categories.map((c) => (
            <button key={c} onClick={() => setCat(c)}
              className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition ${
                cat === c ? "bg-primary-600 text-white" : "bg-white border border-slate-200 hover:border-slate-300"
              }`}>{c}</button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((c) => (
          <CourseCard key={c.id} course={c} to={`/student/courses/${c.id}`} />
        ))}
        {filtered.length === 0 && <p className="col-span-full text-center text-slate-400 py-12">No courses found.</p>}
      </div>
    </div>
  );
}