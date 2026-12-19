import { useState, type FormEvent, useEffect } from "react";
import {
  useGetContactInfoQuery,
  useUpdateContactInfoMutation,
  useGetContactMessagesQuery,
  useDeleteContactMessageMutation,
} from "../../pages/contact/contactApi";

const AdminContact = () => {
  const { data: contactInfo, isLoading, isError } = useGetContactInfoQuery();

  const [updateContactInfo, { isLoading: isSaving }] =
    useUpdateContactInfoMutation();

  const {
    data: messages,
    isLoading: messagesLoading,
    isError: messagesError,
  } = useGetContactMessagesQuery();

  const [deleteContactMessage] = useDeleteContactMessageMutation();

  const [formData, setFormData] = useState({
    phone: "",
    email: "",
    instagram: "",
    facebook: "",
  });

  const [status, setStatus] = useState("");

  useEffect(() => {
    if (contactInfo) {
      setFormData({
        phone: contactInfo.phone || "",
        email: contactInfo.email || "",
        instagram: contactInfo.instagram || "",
        facebook: contactInfo.facebook || "",
      });
    }
  }, [contactInfo]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("");

    try {
      await updateContactInfo({
        ...formData,
        id: contactInfo?.id,
      }).unwrap();

      setStatus("Əlaqə məlumatları uğurla yeniləndi!");
    } catch {
      setStatus("Məlumatları yeniləmək mümkün olmadı!");
    }
  };

  const handleDelete = async (id: number) => {
    const confirmDelete = window.confirm(
      "Bu mesajı silmək istədiyinizə əminsiniz?",
    );

    if (!confirmDelete) return;

    try {
      await deleteContactMessage(id).unwrap();
    } catch {
      alert("Mesaj silinmədi!");
    }
  };

  const inputStyle =
    "w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none focus:border-amber-500";

  return (
    <div className="min-h-screen bg-slate-950 p-4 text-white sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-8 text-2xl font-bold sm:text-3xl">
          Əlaqə bölməsinin idarə edilməsi
        </h1>

        {/* Əlaqə məlumatları */}
        <form
          onSubmit={handleSubmit}
          className="mb-10 grid gap-5 rounded-2xl border border-slate-800 bg-slate-900 p-5 sm:p-7"
        >
          <h2 className="text-xl font-semibold">Əlaqə məlumatları</h2>

          {isLoading && <p>Məlumatlar yüklənir...</p>}

          {isError && (
            <p className="text-red-400">Əlaqə məlumatları yüklənmədi.</p>
          )}

          <div className="grid gap-2">
            <label>Telefon</label>
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Telefon nömrəsi"
              className={inputStyle}
              required
            />
          </div>

          <div className="grid gap-2">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email ünvanı"
              className={inputStyle}
              required
            />
          </div>

          <div className="grid gap-2">
            <label>Instagram linki</label>
            <input
              name="instagram"
              value={formData.instagram}
              onChange={handleChange}
              placeholder="https://instagram.com/..."
              className={inputStyle}
            />
          </div>

          <div className="grid gap-2">
            <label>Facebook linki</label>
            <input
              name="facebook"
              value={formData.facebook}
              onChange={handleChange}
              placeholder="https://facebook.com/..."
              className={inputStyle}
            />
          </div>

          <button
            type="submit"
            disabled={isSaving || isLoading || isError}
            className="w-full rounded-lg bg-amber-500 px-6 py-3 font-semibold text-black transition hover:bg-amber-400 disabled:opacity-50 sm:w-auto"
          >
            {isSaving ? "Yadda saxlanılır..." : "Məlumatları yenilə"}
          </button>

          {status && <p className="text-sm text-amber-400">{status}</p>}
        </form>

        {/* Müştəri mesajları */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 sm:p-7">
          <h2 className="mb-6 text-xl font-semibold">Müştəri mesajları</h2>

          {messagesLoading && <p>Mesajlar yüklənir...</p>}

          {messagesError && (
            <p className="text-red-400">Mesajları yükləmək mümkün olmadı.</p>
          )}

          {!messagesLoading && !messagesError && messages?.length === 0 && (
            <p className="text-slate-400">Hələ heç bir mesaj yoxdur.</p>
          )}

          <div className="grid gap-4">
            {messages?.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-700 bg-slate-800 p-4"
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-semibold text-amber-400">
                    {item.name} {item.surname}
                  </h3>

                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="rounded-lg bg-red-600 px-3 py-2 text-sm hover:bg-red-500"
                  >
                    Sil
                  </button>
                </div>

                <div className="grid gap-2 text-sm text-slate-300">
                  <p>Telefon: {item.phone}</p>
                  <p>Email: {item.email || "Qeyd edilməyib"}</p>
                  <p>Məhsullar: {item.product?.join(", ") || "Seçilməyib"}</p>
                  <p className="break-words">Mesaj: {item.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminContact;
