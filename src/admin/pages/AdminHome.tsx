import { useState, type FormEvent } from "react";

import {
  useGetHomeQuery,
  useUpdateHomeMutation,
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} from "../../pages/home/homeApi";

import ImageUpload from "../../components/ImageUpload";

function AdminHome() {
  const { data: home } = useGetHomeQuery();
  const [updateHome] = useUpdateHomeMutation();

  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  const { data: categories } = useGetCategoriesQuery();

  const [createCategory] = useCreateCategoryMutation();
  const [updateCategory] = useUpdateCategoryMutation();
  const [deleteCategory] = useDeleteCategoryMutation();

  const [name, setName] = useState("");
  const [categoryImage, setCategoryImage] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  const handleHomeSubmit = async (e: FormEvent) => {
    e.preventDefault();

    await updateHome({
      id: home?.id || 1,
      title,
      subtitle,
      description,
      image,
    });

    alert("Banner yeniləndi!");
  };

  const handleCategorySubmit = async (e: FormEvent) => {
    e.preventDefault();

    const category = {
      name,
      image: categoryImage,
      path: "/products",
      order: (categories?.length || 0) + 1,
    };

    if (editingId) {
      await updateCategory({ id: editingId, ...category });
    } else {
      await createCategory(category);
    }

    setName("");
    setCategoryImage("");
    setEditingId(null);
  };

  const handleEdit = (category: NonNullable<typeof categories>[number]) => {
    setName(category.name);
    setCategoryImage(category.image);
    setEditingId(category.id);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Kateqoriyanı silmək istəyirsiniz?")) {
      await deleteCategory(id);
    }
  };

  return (
    <div className="min-h-screen w-full min-w-0 overflow-x-hidden bg-slate-950 p-3 text-white sm:p-5 lg:p-6">
      <div className="mx-auto w-full min-w-0 max-w-7xl space-y-6 sm:space-y-8">
        <h1 className="break-words text-2xl font-bold sm:text-3xl">
          Ana səhifə idarəetməsi
        </h1>

        {/* BANNER */}
        <section className="w-full min-w-0 rounded-xl bg-slate-900 p-4 sm:p-6">
          <h2 className="mb-4 text-lg font-semibold sm:text-xl">Banner</h2>

          <form
            onSubmit={handleHomeSubmit}
            className="grid w-full min-w-0 gap-3 sm:gap-4"
          >
            <input
              placeholder="Üst yazı"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className="w-full min-w-0 rounded-lg bg-slate-800 p-3"
            />

            <input
              placeholder="Əsas başlıq"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full min-w-0 rounded-lg bg-slate-800 p-3"
            />

            <textarea
              placeholder="Açıqlama"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-28 w-full min-w-0 resize-y rounded-lg bg-slate-800 p-3"
            />

            <button className="w-full rounded-lg bg-amber-500 p-3 font-semibold text-black hover:bg-amber-600 sm:w-fit sm:px-6">
              Banneri yadda saxla
            </button>
          </form>
        </section>

        {/* KATEQORİYA FORMU */}
        <section className="w-full min-w-0 rounded-xl bg-slate-900 p-4 sm:p-6">
          <h2 className="mb-4 text-lg font-semibold sm:text-xl">
            Kateqoriyalar
          </h2>

          <form
            onSubmit={handleCategorySubmit}
            className="grid w-full min-w-0 gap-3 sm:gap-4"
          >
            <input
              placeholder="Kateqoriyanın adı"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full min-w-0 rounded-lg bg-slate-800 p-3"
            />

            <div className="w-full min-w-0">
              <ImageUpload
                currentImage={categoryImage}
                onChange={(imageUrl) => setCategoryImage(imageUrl)}
              />
            </div>

            <button className="w-full rounded-lg bg-amber-500 p-3 font-semibold text-black hover:bg-amber-600 sm:w-fit sm:px-6">
              {editingId ? "Yenilə" : "Kateqoriya əlavə et"}
            </button>
          </form>
        </section>

        {/* KATEQORİYA SİYAHISI */}
        <section className="w-full min-w-0 overflow-hidden rounded-xl bg-slate-900 p-4 sm:p-6">
          <h2 className="mb-4 text-lg font-semibold sm:text-xl">
            Mövcud kateqoriyalar
          </h2>

          <div className="grid w-full min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories?.map((category) => (
              <div
                key={category.id}
                className="w-full min-w-0 overflow-hidden rounded-xl bg-slate-800 p-3 sm:p-4"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-40 w-full rounded-lg object-cover sm:h-44"
                />

                <h3 className="mt-3 break-words font-semibold">
                  {category.name}
                </h3>

                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(category)}
                    className="rounded-lg bg-blue-600 px-3 py-2 text-sm"
                  >
                    Redaktə
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(category.id)}
                    className="rounded-lg bg-red-600 px-3 py-2 text-sm"
                  >
                    Sil
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default AdminHome;
