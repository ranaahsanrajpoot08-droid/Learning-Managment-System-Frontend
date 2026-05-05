import { useState } from "react";
import { Link, useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import { FiUser, FiMail, FiLock, FiShield, FiUserCheck, FiBookOpen } from "react-icons/fi";

export default function Register() {
  const { register, user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "student",
  });

  if (user) return <Navigate to={`/${user.role}/dashboard`} replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      return toast.error("Passwords do not match");
    }
    if (form.password.length < 6) {
      return toast.error("Password must be at least 6 characters");
    }

    setLoading(true);
    const res = await register({
      name: form.name,
      email: form.email,
      password: form.password,
      role: form.role,
    });
    setLoading(false);

    if (res.ok) {
      toast.success("Account created successfully! 🎉");
      navigate(`/${res.user.role}/dashboard`);
    } else {
      toast.error(res.message);
    }
  };

  const roleOptions = [
    { value: "student", label: "Student", icon: FiUserCheck, desc: "Learn from courses" },
    { value: "instructor", label: "Instructor", icon: FiBookOpen, desc: "Teach & create courses" },
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left Banner */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-purple-600 via-primary-700 to-primary-800 text-white p-12 flex-col justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center font-bold">L</div>
          <span className="font-bold text-xl">LearnHub</span>
        </div>
        <div>
          <h1 className="text-4xl font-bold leading-tight mb-4">
            Start your learning journey today.
          </h1>
          <p className="text-white/80 text-lg mb-6">
            Join thousands of learners and instructors on the most modern LMS platform.
          </p>
          <ul className="space-y-3 text-white/90">
            <li className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs">✓</div>
              Access to 100+ premium courses
            </li>
            <li className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs">✓</div>
              Learn at your own pace
            </li>
            <li className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs">✓</div>
              Earn certificates of completion
            </li>
          </ul>
        </div>
        <p className="text-white/60 text-sm">© 2025 LearnHub. All rights reserved.</p>
      </div>

      {/* Form */}
      <div className="flex-1 flex items-center justify-center p-6 overflow-y-auto">
        <div className="w-full max-w-md py-8">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary-600 text-white flex items-center justify-center font-bold">L</div>
            <span className="font-bold text-xl">LearnHub</span>
          </div>

          <h2 className="text-2xl font-bold mb-1">Create your account</h2>
          <p className="text-slate-500 mb-6">Sign up to get started with LearnHub.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Role Selection Cards */}
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-2">I want to join as</label>
              <div className="grid grid-cols-2 gap-3">
                {roleOptions.map((r) => (
                  <button
                    type="button"
                    key={r.value}
                    onClick={() => setForm({ ...form, role: r.value })}
                    className={`p-3 rounded-lg border-2 text-left transition ${
                      form.role === r.value
                        ? "border-primary-600 bg-primary-50"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <r.icon className={`mb-1 ${form.role === r.value ? "text-primary-600" : "text-slate-400"}`} size={20} />
                    <p className={`font-medium text-sm ${form.role === r.value ? "text-primary-700" : "text-slate-700"}`}>
                      {r.label}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{r.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Full Name */}
            <div>
              <label className="text-sm font-medium text-slate-700">Full Name</label>
              <div className="relative mt-1">
                <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  required
                  className="input pl-10"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="text-sm font-medium text-slate-700">Email</label>
              <div className="relative mt-1">
                <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  className="input pl-10"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-sm font-medium text-slate-700">Password</label>
              <div className="relative mt-1">
                <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  required
                  minLength={6}
                  className="input pl-10"
                  placeholder="At least 6 characters"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="text-sm font-medium text-slate-700">Confirm Password</label>
              <div className="relative mt-1">
                <FiShield className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  required
                  className="input pl-10"
                  placeholder="Re-enter your password"
                  value={form.confirmPassword}
                  onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                />
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-start gap-2 text-xs text-slate-600">
              <input type="checkbox" required className="mt-0.5 accent-primary-600" />
              <span>
                I agree to the{" "}
                <a href="#" className="text-primary-600 hover:underline">Terms of Service</a> and{" "}
                <a href="#" className="text-primary-600 hover:underline">Privacy Policy</a>
              </span>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-2.5">
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            Already have an account?{" "}
            <Link to="/login" className="text-primary-600 hover:underline font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}