import { useState, type FormEvent, type ChangeEvent } from "react";
import { useNavigate } from "react-router";
import {
  useRegisterUserMutation,
  useLoginUserMutation,
} from "../pages/auth/authApi";

function Register() {
  const navigate = useNavigate();

  const [registerUser, { isLoading: registerLoading }] =
    useRegisterUserMutation();

  const [loginUser, { isLoading: loginLoading }] = useLoginUserMutation();

  const [isLogin, setIsLogin] = useState(false);

  const [form, setForm] = useState({
    name: "",
    surname: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");

  const isLoading = registerLoading || loginLoading;

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });

    setMessage("");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors: Record<string, string> = {};

    if (!isLogin) {
      if (!form.name.trim()) {
        newErrors.name = "Adınızı daxil edin";
      }

      if (!form.surname.trim()) {
        newErrors.surname = "Soyadınızı daxil edin";
      }
    }

    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Düzgün email daxil edin";
    }

    if (form.password.length < 6) {
      newErrors.password = "Şifrə ən azı 6 simvol olmalıdır";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    try {
      if (isLogin) {
        await loginUser({
          email: form.email,
          password: form.password,
        }).unwrap();
      } else {
        await registerUser(form).unwrap();
      }

      navigate("/contact");
    } catch (error: any) {
      setMessage(
        error?.data?.message ||
          (isLogin
            ? "Giriş zamanı xəta baş verdi"
            : "Qeydiyyat zamanı xəta baş verdi"),
      );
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
          <h1 className="text-3xl font-bold text-slate-800">
            {isLogin ? "Hesaba giriş" : "Qeydiyyat"}
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            {isLogin
              ? "Mövcud hesabınıza daxil olun"
              : "Hesab yaradaraq saytımızdan istifadə edin"}
          </p>
        </div>

        {!isLogin && (
          <>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Ad
              </label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className={inputStyle}
                placeholder="Adınızı daxil edin"
              />

              {errors.name && <p className={errorStyle}>{errors.name}</p>}
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Soyad
              </label>

              <input
                type="text"
                name="surname"
                value={form.surname}
                onChange={handleChange}
                className={inputStyle}
                placeholder="Soyadınızı daxil edin"
              />

              {errors.surname && <p className={errorStyle}>{errors.surname}</p>}
            </div>
          </>
        )}

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Email
          </label>

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className={inputStyle}
            placeholder="example@gmail.com"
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
            placeholder="Ən azı 6 simvol"
          />

          {errors.password && <p className={errorStyle}>{errors.password}</p>}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded-xl bg-amber-500 px-5 py-3.5 font-semibold text-white shadow-lg transition duration-200 hover:-translate-y-0.5 hover:bg-amber-600 disabled:opacity-50"
        >
          {isLoading
            ? "Gözləyin..."
            : isLogin
              ? "Daxil ol"
              : "Qeydiyyatdan keç"}
        </button>

        {message && (
          <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-center text-sm font-medium text-red-600">
            {message}
          </p>
        )}

        <p className="text-center text-sm text-slate-600">
          {isLogin ? "Hesabınız yoxdur?" : "Artıq hesabınız var?"}

          <button
            type="button"
            onClick={() => {
              setIsLogin(!isLogin);
              setErrors({});
              setMessage("");
            }}
            className="ml-2 font-semibold text-amber-600 hover:text-amber-700"
          >
            {isLogin ? "Qeydiyyat" : "Daxil ol"}
          </button>
        </p>
      </form>
    </div>
  );
}

export default Register;
