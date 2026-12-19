import { useState } from "react";
import {
  useGetProductQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} from "../../pages/products/productsApi";
import ImageUpload from "../../components/ImageUpload";

const AdminProducts = () => {
  const { data: products, isLoading } = useGetProductQuery();

  const [createProduct] = useCreateProductMutation();
  const [updateProduct] = useUpdateProductMutation();
  const [deleteProduct] = useDeleteProductMutation();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [isAvailable, setIsAvailable] = useState(true);
  const [editingId, setEditingId] = useState<number | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const product = {
      title,
      price: Number(price),
      category,
      description,
      image,
      isAvailable,
    };

    try {
      if (editingId) {
        await updateProduct({ id: editingId, ...product }).unwrap();
      } else {
        await createProduct(product).unwrap();
      }

      setTitle("");
      setPrice("");
      setCategory("");
      setDescription("");
      setImage("");
      setIsAvailable(true);
      setEditingId(null);
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (product: NonNullable<typeof products>[number]) => {
    setTitle(product.title);
    setPrice(String(product.price));
    setCategory(product.category);
    setDescription(product.description);
    setImage(product.image);
    setIsAvailable(product.isAvailable !== false);
    setEditingId(product.id);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Məhsulu silmək istəyirsiniz?")) return;

    try {
      await deleteProduct(id).unwrap();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-[#111827] p-6 text-white">
      <h1 className="mb-6 text-2xl font-bold">Məhsullar</h1>

      <form
        onSubmit={handleSubmit}
        className="mb-8 grid gap-4 rounded-xl bg-[#1e293b] p-5"
      >
        <input
          className="rounded-lg bg-slate-800 p-3"
          placeholder="Məhsulun adı"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          className="rounded-lg bg-slate-800 p-3"
          type="number"
          placeholder="Qiymət"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <input
          className="rounded-lg bg-slate-800 p-3"
          placeholder="Kateqoriya"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />

        <div className="w-full max-w-full overflow-hidden">
          <ImageUpload
            currentImage={image}
            onChange={(imageUrl) => setImage(imageUrl)}
          />
        </div>

        <textarea
          className="rounded-lg bg-slate-800 p-3"
          placeholder="Məhsulun təsviri"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <label className="flex items-center gap-3 rounded-lg bg-slate-800 p-3 cursor-pointer">
          <input
            type="checkbox"
            checked={isAvailable}
            onChange={(e) => setIsAvailable(e.target.checked)}
            className="h-5 w-5 accent-amber-500"
          />
          <span>Məhsul satışda mövcuddur</span>
        </label>

        <button className="rounded-lg bg-amber-500 p-3 font-semibold text-black">
          {editingId ? "Yadda saxla" : "Məhsul əlavə et"}
        </button>
      </form>

      <h2 className="mb-4 text-xl font-semibold">Məhsul siyahısı</h2>

      {isLoading ? (
        <p>Yüklənir...</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products?.map((product) => (
            <div key={product.id} className="rounded-xl bg-[#1e293b] p-4">
              <img
                src={product.image}
                alt={product.title}
                className="mb-3 h-40 w-full rounded-lg bg-white object-contain p-2"
              />

              <h3 className="font-semibold">{product.title}</h3>

              <p className="mt-2 text-amber-400">{product.price} AZN</p>

              <p className="mt-1 text-sm text-slate-400">{product.category}</p>

              <p
                className={`mt-2 text-sm font-semibold ${product.isAvailable === false ? "text-red-400" : "text-green-400"}`}
              >
                {product.isAvailable === false ? "Tükənib" : "Mövcuddur"}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleEdit(product)}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-sm"
                >
                  Redaktə
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(product.id)}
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

export default AdminProducts;
