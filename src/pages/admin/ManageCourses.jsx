import { useState } from "react";
import { FiPlus, FiTrash2, FiEdit2 } from "react-icons/fi";
import DataTable from "../../components/DataTable";
import ModalForm from "../../components/ModalForm";
import { useCourses } from "../../context/CourseContext";
import toast from "react-hot-toast";

const empty = {
  title: "", description: "", category: "Web Development", level: "Beginner", price: 0,
  thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600",
  duration: "0h", instructorName: "Admin",
};

export default function ManageCourses() {
  const { courses, addCourse, updateCourse, deleteCourse } = useCourses();
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);

  const open = (c) => { setEditing(c); setForm(c || empty); setModal(true); };
  const submit = () => {
    if (editing) { updateCourse(editing.id, form); toast.success("Course updated"); }
    else { addCourse(form); toast.success("Course created"); }
    setModal(false);
  };
  const remove = (id) => { if (confirm("Delete?")) { deleteCourse(id); toast.success("Deleted"); } };

  const columns = [
    { key: "title", label: "Course", render: (r) => (
      <div className="flex items-center gap-3">
        <img src={r.thumbnail} className="w-12 h-10 rounded object-cover" />
        <div>
          <p className="font-medium">{r.title}</p>
          <p className="text-xs text-slate-500">{r.instructorName}</p>
        </div>
      </div>
    )},
    { key: "category", label: "Category" },
    { key: "level", label: "Level" },
    { key: "price", label: "Price", render: (r) => `$${r.price}` },
    { key: "students", label: "Students" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Manage Courses</h1>
          <p className="text-slate-500">{courses.length} courses available</p>
        </div>
        <button className="btn-primary" onClick={() => open(null)}><FiPlus /> Add Course</button>
      </div>

      <DataTable columns={columns} data={courses}
        actions={(r) => (
          <div className="flex justify-end gap-2">
            <button onClick={() => open(r)} className="text-primary-600 hover:bg-primary-50 p-2 rounded-lg"><FiEdit2 /></button>
            <button onClick={() => remove(r.id)} className="text-rose-600 hover:bg-rose-50 p-2 rounded-lg"><FiTrash2 /></button>
          </div>
        )} />

      <ModalForm open={modal} onClose={() => setModal(false)} title={editing ? "Edit Course" : "Add Course"} onSubmit={submit}>
        <Field label="Title"><input className="input" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></Field>
        <Field label="Description"><textarea rows="3" className="input" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Category"><input className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} /></Field>
          <Field label="Level">
            <select className="input" value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })}>
              <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
            </select>
          </Field>
          <Field label="Price ($)"><input type="number" className="input" value={form.price} onChange={(e) => setForm({ ...form, price: +e.target.value })} /></Field>
          <Field label="Duration"><input className="input" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} /></Field>
        </div>
        <Field label="Thumbnail URL"><input className="input" value={form.thumbnail} onChange={(e) => setForm({ ...form, thumbnail: e.target.value })} /></Field>
      </ModalForm>
    </div>
  );
}

const Field = ({ label, children }) => (
  <div><label className="text-sm font-medium text-slate-700 block mb-1">{label}</label>{children}</div>
);