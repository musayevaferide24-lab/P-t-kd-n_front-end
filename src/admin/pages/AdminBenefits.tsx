import { useState } from "react";
import {
  useGetBenefitsQuery,
  useCreateBenefitMutation,
  useUpdateBenefitMutation,
  useDeleteBenefitMutation,
} from "../../pages/benefits/benefitsApi";

const AdminBenefits = () => {
  const { data: benefits, isLoading, isError } = useGetBenefitsQuery();

  const [createBenefit] = useCreateBenefitMutation();
  const [updateBenefit] = useUpdateBenefitMutation();
  const [deleteBenefit] = useDeleteBenefitMutation();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const benefit = {
      title,
      description,
      image,
    };

    try {
      if (editingId !== null) {
        await updateBenefit({ id: editingId, ...benefit }).unwrap();
      } else {
        await createBenefit(benefit).unwrap();
      }

      setTitle("");
      setDescription("");
      setImage("");
      setEditingId(null);
    } catch (error) {
      console.log("Fayda əlavə etmə xətası:", error);
      alert("Fayda əlavə edilmədi. Console bölməsində xətaya bax.");
    }
  };

  const handleEdit = (benefit: NonNullable<typeof benefits>[number]) => {
    setTitle(benefit.title);
    setDescription(benefit.description);
    setImage(benefit.image);
    setEditingId(benefit.id);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Bu məlumatı silmək istəyirsiniz?")) return;

    try {
      await deleteBenefit(id).unwrap();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-[#111827] p-6 text-white">
      <h1 className="mb-6 text-2xl font-bold">Faydalar</h1>

      <form
        onSubmit={handleSubmit}
        className="mb-8 grid gap-4 rounded-xl bg-[#1e293b] p-5"
      >
        <input
          className="rounded-lg bg-slate-800 p-3"
          placeholder="Faydanın başlığı"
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
          placeholder="Fayda haqqında məlumat"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <button className="rounded-lg bg-amber-500 p-3 font-semibold text-black">
          {editingId !== null ? "Yadda saxla" : "Fayda əlavə et"}
        </button>
      </form>

      <h2 className="mb-4 text-xl font-semibold">Fayda siyahısı</h2>

      {isLoading ? (
        <p>Yüklənir...</p>
      ) : isError ? (
        <p className="text-red-400">Məlumatlar yüklənmədi!</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits?.map((benefit) => (
            <div key={benefit.id} className="rounded-xl bg-[#1e293b] p-4">
              <img
                src={benefit.image}
                alt={benefit.title}
                className="mb-3 h-40 w-full rounded-lg bg-white object-cover"
              />

              <h3 className="font-semibold">{benefit.title}</h3>

              <p className="mt-2 text-sm text-slate-400">
                {benefit.description}
              </p>

              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => handleEdit(benefit)}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-sm"
                >
                  Redaktə
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(benefit.id)}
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

export default AdminBenefits;
