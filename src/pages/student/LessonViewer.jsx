import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiCheckCircle, FiList } from "react-icons/fi";
import { useCourses } from "../../context/CourseContext";
import Spinner from "../../components/Spinner";
import toast from "react-hot-toast";

export default function LessonViewer() {
  const { id, lessonId } = useParams();
  const courseId = +id, lid = +lessonId;
  const navigate = useNavigate();
  const { courses, getLessons, fetchLessons, completeLesson, myEnrollments } = useCourses();
  const course = courses.find((c) => c.id === courseId);
  const lessons = getLessons(courseId);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (lessons.length === 0) {
      fetchLessons(courseId).finally(() => setLoading(false));
    } else { setLoading(false); }
  }, [courseId]);

  if (loading) return <Spinner label="Loading lesson..." />;
  const idx = lessons.findIndex((l) => l.id === lid);
  const lesson = lessons[idx];
  if (!lesson) return <p className="p-6">Lesson not found.</p>;

  const enrollment = myEnrollments().find((e) => e.courseId === courseId);
  const completed = enrollment?.completedLessons.includes(lid);

  const goNext = () => lessons[idx + 1] && navigate(`/student/courses/${courseId}/lesson/${lessons[idx + 1].id}`);
  const goPrev = () => lessons[idx - 1] && navigate(`/student/courses/${courseId}/lesson/${lessons[idx - 1].id}`);

  const markComplete = async () => {
    try { await completeLesson(courseId, lid); toast.success("Lesson completed!"); }
    catch { toast.error("Failed"); }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div className="lg:col-span-3 space-y-5">
        <Link to={`/student/courses/${courseId}`} className="text-sm text-slate-500 hover:text-primary-600 flex items-center gap-1">
          <FiArrowLeft /> Back to course
        </Link>

        <div className="aspect-video bg-gradient-to-br from-slate-900 to-slate-700 rounded-2xl flex items-center justify-center text-white">
          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur mx-auto mb-3 flex items-center justify-center">
              <div className="w-0 h-0 border-y-8 border-y-transparent border-l-[14px] border-l-white ml-1" />
            </div>
            <p className="font-medium">{lesson.title}</p>
            <p className="text-sm text-white/70">{lesson.duration}</p>
          </div>
        </div>

        <div className="card p-6">
          <h1 className="text-2xl font-bold">{lesson.title}</h1>
          <p className="text-slate-500 text-sm mb-4">Lesson {idx + 1} of {lessons.length}</p>
          <p className="text-slate-700 leading-relaxed">{lesson.content}</p>

          <div className="flex items-center justify-between mt-6 pt-6 border-t border-slate-200">
            <button onClick={goPrev} disabled={idx === 0} className="btn-outline disabled:opacity-50">
              <FiArrowLeft /> Previous
            </button>
            <button onClick={markComplete} className={`btn ${completed ? "bg-emerald-50 text-emerald-700" : "btn-primary"}`}>
              <FiCheckCircle /> {completed ? "Completed" : "Mark Complete"}
            </button>
            <button onClick={goNext} disabled={idx === lessons.length - 1} className="btn-outline disabled:opacity-50">
              Next <FiArrowRight />
            </button>
          </div>
        </div>
      </div>

      <aside className="card p-5 h-fit sticky top-20">
        <h3 className="font-semibold mb-3 flex items-center gap-2"><FiList /> {course?.title}</h3>
        <div className="space-y-1">
          {lessons.map((l, i) => {
            const done = enrollment?.completedLessons.includes(l.id);
            const active = l.id === lid;
            return (
              <Link key={l.id} to={`/student/courses/${courseId}/lesson/${l.id}`}
                className={`flex items-center gap-2 p-2 rounded-lg text-sm ${
                  active ? "bg-primary-50 text-primary-700 font-medium" : "hover:bg-slate-50"
                }`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                  done ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-600"
                }`}>{done ? "✓" : i + 1}</div>
                <span className="truncate flex-1">{l.title}</span>
              </Link>
            );
          })}
        </div>
      </aside>
    </div>
  );
}