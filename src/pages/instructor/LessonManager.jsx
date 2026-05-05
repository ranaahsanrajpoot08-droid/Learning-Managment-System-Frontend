import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FiPlus, FiEdit2, FiTrash2, FiArrowLeft, FiPlay } from "react-icons/fi";
import ModalForm from "../../components/ModalForm";
import Spinner from "../../components/Spinner";
import { useCourses } from "../../context/CourseContext";
import toast from "react-hot-toast";

export default function LessonManager() {
  const { id } = useParams();
  const courseId = +id;
  const { courses, getLessons, fetchLessons, addLesson, updateLesson, deleteLesson } = useCourses();
  const course = courses.find((c) => c.id === courseId);
  const lessons = getLessons(courseId);
  const [loading, setLoading] = useState(true);

  const empty = { title: "", duration: "10:00", content: "" };
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);

  useEffect(() => {
    fetchLessons(courseId).finally(() => setLoading(false));
  }, [courseId]);

  if (loading) return <Spinner label="Loading lessons..." />;
  if (!course) return <div className="p-6">Course not found.</div>;

  const open = (l) => { setEditing(l); setForm(l || empty); setModal(true); };
  const submit = async () => {
    try {
      if (editing) { await updateLesson(courseId, editing.id, form); toast.success("Lesson updated"); }
      else { await addLesson(courseId, form); toast.success("Lesson added"); }
      setModal(false);
    } catch { toast.error("Operation failed"); }
  };
  const remove = async (lid) => {
    if (confirm("Delete?")) {
      try { await deleteLesson(courseId, lid); toast.success("Deleted"); }
      catch { toast.error("Delete failed"); }
    }
  };

  return (
    <div className="space-y-4">
      <Link to="/instructor/courses" className="text-sm text-slate-500 hover:text-primary-600 flex items-center gap-1">
        <FiArrowLeft /> Back to courses
      </Link>
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold">{course.title}</h1>
          <p className="text-slate-500">{lessons.length} lessons</p>
        </div>
        <button className="btn-primary" onClick={() => open(null)}><FiPlus /> Add Lesson</button>
      </div>

      <div className="space-y-2">
        {lessons.map((l, i) => (
          <div key={l.id} className="card p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-primary-50 text-primary-700 flex items-center justify-center font-semibold">{i + 1}</div>
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{l.title}</p>
              <p className="text-xs text-slate-500 flex items-center gap-1"><FiPlay /> {l.duration}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => open(l)} className="text-primary-600 hover:bg-primary-50 p-2 rounded-lg"><FiEdit2 /></button>
              <button onClick={() => remove(l.id)} className="text-rose-600 hover:bg-rose-50 p-2 rounded-lg"><FiTrash2 /></button>
            </div>
          </div>
        ))}
        {lessons.length === 0 && <p className="text-center text-slate-400 py-12">No lessons yet.</p>}
      </div>

      <ModalForm open={modal} onClose={() => setModal(false)} title={editing ? "Edit Lesson" : "New Lesson"} onSubmit={submit}>
        <Field label="Title"><input className="input" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></Field>
        <Field label="Duration"><input className="input" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} /></Field>
        <Field label="Content"><textarea rows="5" className="input" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} /></Field>
      </ModalForm>
    </div>
  );
}
const Field = ({ label, children }) => (
  <div><label className="text-sm font-medium text-slate-700 block mb-1">{label}</label>{children}</div>
);