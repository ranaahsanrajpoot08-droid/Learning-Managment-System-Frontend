import { useState } from "react";
import { FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";
import DataTable from "../../components/DataTable";
import ModalForm from "../../components/ModalForm";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";

const empty = { name: "", email: "", password: "", role: "student", avatar: "https://i.pravatar.cc/100" };

export default function ManageUsers() {
  const { users, addUser, updateUser, deleteUser } = useAuth();
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);

  const open = (u) => {
    setEditing(u);
    setForm(u || empty);
    setModal(true);
  };

  const submit = () => {
    if (editing) { updateUser(editing.id, form); toast.success("User updated"); }
    else { addUser(form); toast.success("User created"); }
    setModal(false);
  };

  const remove = (id) => {
    if (confirm("Delete this user?")) { deleteUser(id); toast.success("User deleted"); }
  };

  const columns = [
    { key: "name", label: "User", render: (r) => (
      <div className="flex items-center gap-3">
        <img src={r.avatar} className="w-8 h-8 rounded-full" />
        <div>
          <p className="font-medium">{r.name}</p>
          <p className="text-xs text-slate-500">{r.email}</p>
        </div>
      </div>
    )},
    { key: "role", label: "Role", render: (r) => (
      <span className="badge bg-primary-50 text-primary-700 capitalize">{r.role}</span>
    )},
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Manage Users</h1>
          <p className="text-slate-500">{users.length} total users</p>
        </div>
        <button className="btn-primary" onClick={() => open(null)}>
          <FiPlus /> Add User
        </button>
      </div>

      <DataTable columns={columns} data={users}
        actions={(r) => (
          <div className="flex justify-end gap-2">
            <button onClick={() => open(r)} className="text-primary-600 hover:bg-primary-50 p-2 rounded-lg"><FiEdit2 /></button>
            <button onClick={() => remove(r.id)} className="text-rose-600 hover:bg-rose-50 p-2 rounded-lg"><FiTrash2 /></button>
          </div>
        )} />

      <ModalForm open={modal} onClose={() => setModal(false)}
        title={editing ? "Edit User" : "Add User"} onSubmit={submit}>
        <Field label="Full Name"><input className="input" value={form.name} required onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
        <Field label="Email"><input type="email" className="input" value={form.email} required onChange={(e) => setForm({ ...form, email: e.target.value })} /></Field>
        <Field label="Password"><input className="input" value={form.password} required onChange={(e) => setForm({ ...form, password: e.target.value })} /></Field>
        <Field label="Role">
          <select className="input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <option value="student">Student</option>
            <option value="instructor">Instructor</option>
            <option value="admin">Admin</option>
          </select>
        </Field>
      </ModalForm>
    </div>
  );
}

const Field = ({ label, children }) => (
  <div><label className="text-sm font-medium text-slate-700 block mb-1">{label}</label>{children}</div>
);