import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { Cog6ToothIcon, HomeIcon, ShoppingBagIcon, ArrowRightOnRectangleIcon } from "@heroicons/react/24/outline";
import Button from "../../../Component/Button";

const navItems = [
  { label: "Dashboard", to: "dashboard", icon: HomeIcon },
  { label: "Products", to: "products", icon: ShoppingBagIcon },
];

export default function AdminLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("admin");
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="flex">
        <aside className="fixed left-0 top-0 z-20 flex h-screen w-72 flex-col justify-between border-r border-slate-700/50 bg-slate-900/95 px-5 py-6 shadow-2xl shadow-black/40 backdrop-blur-xl">
          <div>
            <div className="mb-10 flex items-center gap-3 rounded-3xl bg-slate-800/80 px-4 py-3 shadow-inner shadow-slate-950/20">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300 ring-1 ring-cyan-300/20">
                <Cog6ToothIcon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Admin Panel</p>
                <h1 className="text-xl font-semibold text-white">Control Center</h1>
              </div>
            </div>

            <div className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `group flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-medium transition ${
                        isActive
                          ? "bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-300/20"
                          : "text-slate-300 hover:bg-slate-800/80 hover:text-white"
                      }`
                    }
                  >
                    <Icon className="h-5 w-5" />
                    {item.label}
                  </NavLink>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
             <Button />
          </div>
        </aside>

        <main className="ml-72 flex-1 overflow-hidden">
          <div className="h-screen overflow-y-auto px-8 py-8 sm:px-10">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-400/90">Welcome back</p>
                <h2 className="mt-2 text-3xl font-semibold text-white">Professional Admin Dashboard</h2>
                <p className="mt-2 max-w-2xl text-sm text-slate-400">
                  Use the sidebar to navigate dashboard categories, product management, and quick actions in a modern admin workspace.
                </p>
              </div>
              <div className="rounded-3xl border border-slate-700/70 bg-slate-900/80 px-4 py-3 text-sm text-slate-300 shadow-xl shadow-slate-950/30">
                <span className="font-semibold text-white">Current view:</span> Admin panel
              </div>
            </div>

            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
