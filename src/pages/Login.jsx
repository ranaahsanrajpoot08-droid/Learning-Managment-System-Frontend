import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import { FiUser, FiLock, FiShield } from "react-icons/fi";

export default function Login() {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "admin@lms.io",
    password: "admin123",
    role: "admin",
  });
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to={`/${user.role}/dashboard`} replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await login(form);
    setLoading(false);
    if (res.ok) {
      toast.success("Welcome back!");
      navigate(`/${form.role}/dashboard`);
    } else {
      toast.error(res.message);
    }
  };

  const demos = [
    { role: "admin", email: "admin@lms.io", password: "admin123" },
    { role: "instructor", email: "instructor@lms.io", password: "inst123" },
    { role: "student", email: "student@lms.io", password: "stud123" },
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left Banner */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-primary-600 via-primary-700 to-purple-700 text-white p-12 flex-col justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center font-bold">L</div>
          <span className="font-bold text-xl">LearnHub</span>
        </div>
        <div>
          <h1 className="text-4xl font-bold leading-tight mb-4">
            Empower your learning journey.
          </h1>
          <p className="text-white/80 text-lg">
            A modern LMS platform built for admins, instructors, and students.
          </p>
        </div>
        <p className="text-white/60 text-sm">© 2025 LearnHub. All rights reserved.</p>
      </div>

      {/* Form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary-600 text-white flex items-center justify-center font-bold">L</div>
            <span className="font-bold text-xl">LearnHub</span>
          </div>
          <h2 className="text-2xl font-bold mb-1">Sign in to your account</h2>
          <p className="text-slate-500 mb-6">Choose your role and sign in to continue.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-700">Role</label>
              <div className="grid grid-cols-3 gap-2 mt-1">
                {["admin", "instructor", "student"].map((r) => (
                  <button
                    type="button"
                    key={r}
                    onClick={() => setForm({ ...form, role: r })}
                    className={`px-3 py-2 rounded-lg border text-sm capitalize transition ${
                      form.role === r
                        ? "border-primary-600 bg-primary-50 text-primary-700 font-medium"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <FiShield className="inline mr-1" />{r}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700">Email</label>
              <div className="relative mt-1">
                <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  className="input pl-10"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700">Password</label>
              <div className="relative mt-1">
                <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  required
                  className="input pl-10"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-600">
                <input type="checkbox" className="accent-primary-600" />
                Remember me
              </label>
              <a href="#" className="text-primary-600 hover:underline">Forgot password?</a>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-2.5">
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          {/* ✅ Register Link */}
          <p className="mt-6 text-center text-sm text-slate-600">
            Don't have an account?{" "}
            <Link to="/register" className="text-primary-600 hover:underline font-medium">
              Create one now
            </Link>
          </p>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-white px-2 text-slate-400 uppercase">Or use demo account</span>
            </div>
          </div>

          <div className="p-4 bg-slate-50 rounded-lg">
            <p className="text-xs font-semibold text-slate-600 mb-2">DEMO ACCOUNTS</p>
            <div className="space-y-1">
              {demos.map((d) => (
                <button
                  key={d.role}
                  type="button"
                  onClick={() => setForm(d)}
                  className="w-full text-xs text-left text-slate-600 hover:text-primary-600"
                >
                  <span className="capitalize font-medium">{d.role}:</span> {d.email} / {d.password}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}