import { useState } from "react";
import {
  useGetAboutQuery,
  useCreateAboutMutation,
  useUpdateAboutMutation,
  useDeleteAboutMutation,
} from "../../pages/about/aboutApi";

const AdminAbout = () => {
  const { data: aboutItems, isLoading, isError } = useGetAboutQuery();

  const [createAbout] = useCreateAboutMutation();
  const [updateAbout] = useUpdateAboutMutation();
  const [deleteAbout] = useDeleteAboutMutation();

  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [linkTitle, setLinkTitle] = useState("");
  const [linkUrl, setLinkUrl] = useState("");
  const [linkType, setLinkType] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const about = {
      title,
      image,
      description,
      linkTitle,
      linkUrl,
      linkType,
    };

    try {
      if (editingId !== null) {
        await updateAbout({ id: editingId, ...about }).unwrap();
      } else {
        await createAbout(about).unwrap();
      }

      setTitle("");
      setImage("");
      setDescription("");
      setLinkTitle("");
      setLinkUrl("");
      setLinkType("");
      setEditingId(null);
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (item: NonNullable<typeof aboutItems>[number]) => {
    setTitle(item.title);
    setImage(item.image);
    setDescription(item.description);
    setLinkTitle(item.linkTitle || "");
    setLinkUrl(item.linkUrl || "");
    setLinkType(item.linkType || "");
    setEditingId(item.id);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Bu məlumatı silmək istəyirsiniz?")) return;

    try {
      await deleteAbout(id).unwrap();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-[#111827] p-6 text-white">
      <h1 className="mb-6 text-2xl font-bold">Haqqımızda</h1>

      <form
        onSubmit={handleSubmit}
        className="mb-8 grid gap-4 rounded-xl bg-[#1e293b] p-5"
      >
        <input
          className="rounded-lg bg-slate-800 p-3"
          placeholder="Başlıq"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          className="rounded-lg bg-slate-800 p-3"
          placeholder="Şəkil linki"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          required
        />

        <textarea
          className="rounded-lg bg-slate-800 p-3"
          placeholder="Haqqımızda məlumat"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <input
          className="rounded-lg bg-slate-800 p-3"
          placeholder="Linkin başlığı (istəyə bağlı)"
          value={linkTitle}
          onChange={(e) => setLinkTitle(e.target.value)}
        />

        <input
          className="rounded-lg bg-slate-800 p-3"
          placeholder="Linkin ünvanı (istəyə bağlı)"
          value={linkUrl}
          onChange={(e) => setLinkUrl(e.target.value)}
        />

        <input
          className="rounded-lg bg-slate-800 p-3"
          placeholder="Link növü (istəyə bağlı)"
          value={linkType}
          onChange={(e) => setLinkType(e.target.value)}
        />

        <button className="rounded-lg bg-amber-500 p-3 font-semibold text-black">
          {editingId !== null ? "Yadda saxla" : "Məlumat əlavə et"}
        </button>
      </form>

      <h2 className="mb-4 text-xl font-semibold">Məlumat siyahısı</h2>

      {isLoading ? (
        <p>Yüklənir...</p>
      ) : isError ? (
        <p className="text-red-400">Məlumatlar yüklənmədi!</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {aboutItems?.map((item) => (
            <div key={item.id} className="rounded-xl bg-[#1e293b] p-4">
              <img
                src={item.image}
                alt={item.title}
                className="mb-3 h-40 w-full rounded-lg bg-white object-cover"
              />

              <h3 className="font-semibold">{item.title}</h3>

              <p className="mt-2 text-sm text-slate-400">{item.description}</p>

              {item.linkTitle && (
                <p className="mt-2 text-sm text-amber-400">{item.linkTitle}</p>
              )}

              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => handleEdit(item)}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-sm"
                >
                  Redaktə
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="rounded-lg bg-red-600 px-4 py-2 text-sm"
                >
                  Sil
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminAbout;
