import {
  Contact,
  ExternalLink,
  Heart,
  House,
  Info,
  PackageCheck,
  Users,
} from "lucide-react";
import { useState } from "react";
import { NavLink, Outlet } from "react-router";

const DashboardLayout = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { title: "İstifadəçilər", path: "/dashboard", icon: Users },
    { title: "Ana səhifə", path: "/dashboard/admin/home", icon: House },
    {
      title: "Məhsullar",
      path: "/dashboard/admin/products",
      icon: PackageCheck,
    },
    { title: "Faydaları", path: "/dashboard/admin/benefits", icon: Heart },
    { title: "Haqqımızda", path: "/dashboard/admin/about", icon: Info },
    { title: "Əlaqə", path: "/dashboard/admin/contact", icon: Contact },
    { title: "İstifadəçi səhifəsi", path: "/", icon: ExternalLink },
  ];

  return (
    <div className="min-h-screen bg-[#1D293D] text-slate-400">
      {/* Böyük ekranlar üçün Dashboard */}
      <aside
        className={`fixed left-0 top-0 z-40 hidden h-screen overflow-y-auto bg-[#1D293D] p-4 transition-all duration-300 md:block lg:p-5 ${isOpen ? "w-20" : "w-64"}`}
      >
        <nav className="flex flex-col gap-4 font-semibold">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/dashboard"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg p-3 transition ${
                  isActive
                    ? "bg-[#293552] text-amber-500"
                    : "hover:bg-[#293552]"
                }`
              }
            >
              <link.icon size={20} />
              {!isOpen && <span>{link.title}</span>}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Kiçik ekranlar üçün Dashboard */}
      <div className="md:hidden">
        <div className="flex items-center justify-between bg-[#1D293D] p-4">
          <h2 className="font-bold text-white">Admin Panel</h2>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 text-2xl hover:bg-[#293552]"
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>

        {isOpen && (
          <div
            className="fixed inset-0 z-50 bg-black/40"
            onClick={() => setIsOpen(false)}
          >
            <div
              className="absolute left-0 top-0 h-full w-64 max-w-[85%] overflow-y-auto bg-[#1D293D] p-5 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-8 flex items-center justify-between">
                <h2 className="font-bold text-white">Dashboard</h2>
                <button onClick={() => setIsOpen(false)} className="text-xl">
                  ✕
                </button>
              </div>

              <nav className="flex flex-col gap-3 font-semibold">
                {links.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    end={link.path === "/dashboard"}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-lg p-3 ${
                        isActive
                          ? "bg-[#293552] text-amber-500"
                          : "hover:bg-[#293552]"
                      }`
                    }
                  >
                    <link.icon size={20} />
                    {link.title}
                  </NavLink>
                ))}
              </nav>
            </div>
          </div>
        )}
      </div>

      {/* Açılan səhifələr */}
      <main className="min-h-screen min-w-0 overflow-x-hidden bg-slate-100 p-3 text-slate-800 md:ml-64 md:p-5 lg:p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
