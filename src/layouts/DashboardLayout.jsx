import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  FiHome, FiUsers, FiBookOpen, FiLogOut, FiMenu, FiX,
  FiLayers, FiHelpCircle, FiAward, FiCompass, FiBell, FiSearch
} from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

const NAVS = {
  admin: [
    { to: "/admin/dashboard", label: "Dashboard", icon: FiHome },
    { to: "/admin/users", label: "Manage Users", icon: FiUsers },
    { to: "/admin/courses", label: "Manage Courses", icon: FiBookOpen },
  ],
  instructor: [
    { to: "/instructor/dashboard", label: "Dashboard", icon: FiHome },
    { to: "/instructor/courses", label: "My Courses", icon: FiBookOpen },
    { to: "/instructor/quizzes", label: "Quiz Builder", icon: FiHelpCircle },
  ],
  student: [
    { to: "/student/dashboard", label: "Dashboard", icon: FiHome },
    { to: "/student/courses", label: "Browse Courses", icon: FiCompass },
    { to: "/student/results", label: "My Results", icon: FiAward },
  ],
};

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(true);
  const [mobile, setMobile] = useState(false);

  const items = NAVS[user.role] || [];

  const handleLogout = () => { logout(); navigate("/login"); };

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Sidebar */}
      <aside className={`
        ${open ? "w-64" : "w-20"} 
        ${mobile ? "translate-x-0" : "-translate-x-full"} md:translate-x-0
        fixed md:static z-40 h-screen bg-white border-r border-slate-200 transition-all duration-200
      `}>
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-200">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-white font-bold">L</div>
            {open && <span className="font-bold text-lg">LearnHub</span>}
          </Link>
          <button onClick={() => setOpen(!open)} className="hidden md:block text-slate-400 hover:text-slate-600">
            <FiLayers />
          </button>
        </div>

        <nav className="p-3 space-y-1">
          {items.map((it) => (
            <NavLink key={it.to} to={it.to}
              onClick={() => setMobile(false)}
              className={({ isActive }) => `
                flex items-center gap-3 px-3 py-2.5 rounded-lg transition
                ${isActive ? "bg-primary-50 text-primary-700 font-medium" : "text-slate-600 hover:bg-slate-50"}
              `}>
              <it.icon className="text-lg shrink-0" />
              {open && <span>{it.label}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-slate-200">
          <button onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-rose-600 hover:bg-rose-50">
            <FiLogOut /> {open && "Logout"}
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 flex-1">
            <button className="md:hidden text-slate-600" onClick={() => setMobile(!mobile)}>
              {mobile ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
            <div className="hidden md:flex items-center gap-2 bg-slate-100 rounded-lg px-3 py-2 max-w-md w-full">
              <FiSearch className="text-slate-400" />
              <input className="bg-transparent outline-none w-full text-sm" placeholder="Search..." />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative text-slate-500 hover:text-slate-700">
              <FiBell size={20} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-rose-500 rounded-full" />
            </button>
            <div className="flex items-center gap-3">
              <img src={user.avatar} alt="" className="w-9 h-9 rounded-full object-cover" />
              <div className="hidden sm:block text-right">
                <p className="text-sm font-medium leading-tight">{user.name}</p>
                <p className="text-xs text-slate-500 capitalize">{user.role}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}