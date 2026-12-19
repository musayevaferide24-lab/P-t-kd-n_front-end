import { useState, type FormEvent, type ChangeEvent } from "react";
import { useNavigate } from "react-router";
import { useAdminLoginMutation } from "../../pages/auth/authApi";

function AdminLogin() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [adminLogin] = useAdminLoginMutation();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });

    setSuccess(false);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors: Record<string, string> = {};

    if (!form.email.trim()) {
      newErrors.email = "Email daxil edin";
    }

    if (form.password.length < 6) {
      newErrors.password = "Şifrə ən azı 6 simvol olmalıdır";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      try {
        await adminLogin(form).unwrap();
        setSuccess(true);
        navigate("/dashboard");
      } catch (error: any) {
        setSuccess(false);
        setErrors({
          email: error?.data?.message || "Admin girişi uğursuz oldu",
        });
      }
    }
  };

  const inputStyle =
    "w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100";

  const errorStyle = "mt-2 text-sm font-medium text-red-500";

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-5">
      <form
        onSubmit={handleSubmit}
        className="mx-auto w-full max-w-lg space-y-5 rounded-3xl border border-white bg-white p-8 shadow-xl"
      >
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-800">Admin Girişi</h1>

          <p className="mt-2 text-sm text-slate-500">
            İdarəetmə panelinə daxil olmaq üçün məlumatlarınızı qeyd edin
          </p>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Admin Email
          </label>

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className={inputStyle}
            placeholder="admin@example.com"
          />

          {errors.email && <p className={errorStyle}>{errors.email}</p>}
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Şifrə
          </label>

          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            className={inputStyle}
            placeholder="Şifrənizi daxil edin"
          />

          {errors.password && <p className={errorStyle}>{errors.password}</p>}
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-slate-800 px-5 py-3.5 font-semibold text-white shadow-lg transition duration-200 hover:-translate-y-0.5 hover:bg-slate-900"
        >
          Admin kimi daxil ol
        </button>

        {success && (
          <p className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center text-sm font-medium text-emerald-700">
            Forma yoxlamadan keçdi!
          </p>
        )}
      </form>
    </div>
  );
}

export default AdminLogin;
