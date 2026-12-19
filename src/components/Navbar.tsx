import { Heart, House, Info, Mail, Package } from "lucide-react";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import {
  authApi,
  useGetCurrentUserQuery,
  useLogoutUserMutation,
} from "../pages/auth/authApi";
import logo from "../assets/Pətəkdən_ Təbiətdən süfrənizə.png";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { data: user } = useGetCurrentUserQuery();
  const [logoutUser, { isLoading }] = useLogoutUserMutation();

  const handleLogout = async () => {
    try {
      await logoutUser().unwrap();

      dispatch(authApi.util.resetApiState());

      setIsOpen(false);
      navigate("/", { replace: true });
    } catch (error) {
      console.log("Çıxış zamanı xəta baş verdi:", error);
    }
  };

  const links = [
    { title: "Ana səhifə", path: "/", icon: House },
    { title: "Məhsullar", path: "/products", icon: Package },
    { title: "Faydaları", path: "/benefits", icon: Heart },
    { title: "Haqqımızda", path: "/about", icon: Info },
    { title: "Əlaqə", path: "/contact", icon: Mail },
  ];

  return (
    <div>
      {/* Böyük ekranlar */}
      <nav className="hidden md:flex gap-6 justify-between items-center p-4">
        <div className="flex items-center gap-2">
          <img
            className="w-10 h-10 object-cover rounded-full"
            src={logo}
            alt="Pətəkdən logo"
          />

          <NavLink to="/">
            <span className="text-lg font-bold text-stone-800">Pətəkdən</span>
          </NavLink>
        </div>

        {links.map((link) => (
          <NavLink
            key={link.path}
            className={({ isActive }) => (isActive ? "text-amber-600" : "")}
            to={link.path}
          >
            {link.title}
          </NavLink>
        ))}

        <div className="flex items-center gap-3">
          {user ? (
            <button
              onClick={handleLogout}
              disabled={isLoading}
              className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-600 disabled:opacity-50"
            >
              {isLoading ? "Çıxış edilir..." : "Hesabdan çıxış"}
            </button>
          ) : (
            <>
              <NavLink
                to="/register"
                className="rounded-lg border border-amber-500 px-4 py-2 text-sm font-semibold text-amber-700 transition hover:bg-amber-50"
              >
                İstifadəçi girişi
              </NavLink>

              <NavLink
                to="/admin/login"
                className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-600"
              >
                Admin girişi
              </NavLink>
            </>
          )}
        </div>
      </nav>

      {/* Kiçik ekranlar */}
      <div className="md:hidden">
        <div className="flex justify-between items-center p-4 bg-white shadow-sm">
          <div className="flex items-center gap-2">
            <img
              className="w-9 h-9 object-cover rounded-full"
              src={logo}
              alt="Pətəkdən logo"
            />

            <span className="font-bold text-stone-800">Pətəkdən</span>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="text-2xl p-2">
            {isOpen ? "✕" : "☰"}
          </button>
        </div>

        {isOpen && (
          <div
            className="fixed inset-0 z-50 bg-black/40"
            onClick={() => setIsOpen(false)}
          >
            <div
              className="absolute right-0 top-0 h-full w-72 max-w-[85%] bg-white shadow-xl p-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-lg font-bold text-stone-800">Naviqasiya</h2>

                <button onClick={() => setIsOpen(false)} className="text-xl">
                  ✕
                </button>
              </div>

              <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-4">
                Naviqasiya
              </p>

              <div className="space-y-2">
                {links.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                        isActive
                          ? "bg-amber-100 text-amber-700 font-semibold"
                          : "text-stone-700 hover:bg-stone-100"
                      }`
                    }
                  >
                    <link.icon size={20} />
                    {link.title}
                  </NavLink>
                ))}
              </div>

              <div className="mt-8 grid gap-3">
                {user ? (
                  <button
                    onClick={handleLogout}
                    disabled={isLoading}
                    className="rounded-lg bg-amber-500 px-4 py-3 text-center font-semibold text-white disabled:opacity-50"
                  >
                    {isLoading ? "Çıxış edilir..." : "Hesabdan çıxış"}
                  </button>
                ) : (
                  <>
                    <NavLink
                      to="/register"
                      onClick={() => setIsOpen(false)}
                      className="rounded-lg border border-amber-500 px-4 py-3 text-center font-semibold text-amber-700"
                    >
                      İstifadəçi girişi
                    </NavLink>

                    <NavLink
                      to="/admin/login"
                      onClick={() => setIsOpen(false)}
                      className="rounded-lg bg-amber-500 px-4 py-3 text-center font-semibold text-white"
                    >
                      Admin girişi
                    </NavLink>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Navbar;
