import { Link } from "react-router";
import { useGetProductQuery } from "./productsApi";
import background from "../../assets/WhatsApp Image 2026-12-16 at 22.32.32.jpg";

const Products = () => {
  const { data: products, isLoading, isError } = useGetProductQuery();

  if (isLoading) {
    return (
      <div
        className="min-h-screen w-full bg-cover bg-center bg-no-repeat text-center py-10"
        style={{ backgroundImage: `url(${background})` }}
      >
        Məlumatlar yüklənir...
      </div>
    );
  }

  if (isError) {
    return (
      <div
        className="min-h-screen w-full bg-cover bg-center bg-no-repeat text-center py-10 text-red-500"
        style={{ backgroundImage: `url(${background})` }}
      >
        Məlumatları yükləmək mümkün olmadı.
      </div>
    );
  }

  return (
    <section
      className="w-full min-h-screen bg-cover bg-center bg-no-repeat px-4 sm:px-6 md:px-8 lg:px-12 2xl:px-16 py-8 sm:py-10 lg:py-12"
      style={{ backgroundImage: `url(${background})` }}
    >
      <div className="grid grid-cols-1 min-[400px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5 lg:gap-6">
        {products?.map((product) => (
          <Link
            to={`/products/${product.id}`}
            key={product.id}
            className="border border-[#d6c3a3] rounded-xl p-3 sm:p-4 shadow-sm block min-w-0 bg-[#f8f3e9]/95 hover:bg-[#fffaf0] hover:shadow-lg transition"
          >
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-40 min-[400px]:h-44 sm:h-48 md:h-56 lg:h-60 object-contain"
            />

            <h2 className="font-semibold text-sm sm:text-base mt-3 sm:mt-4 line-clamp-2 text-[#49351f]">
              {product.title}
            </h2>

            <p className="text-[#92764f] text-xs sm:text-sm mt-2">
              {product.category}
            </p>

            <p className="text-lg sm:text-xl font-bold mt-3 text-[#79552b]">
              ${product.price}
            </p>

            {product.isAvailable === false && (
              <button
                type="button"
                disabled
                className="w-full mt-3 rounded-lg bg-[#f3e1d9] text-[#a34f3c] font-semibold py-2 cursor-not-allowed"
              >
                Tükənib
              </button>
            )}

            {product.isAvailable !== false && (
              <button
                type="button"
                disabled
                className="w-full mt-3 rounded-lg bg-[#e8edda] text-[#52613b] font-semibold py-2 cursor-default"
              >
                Mövcuddur
              </button>
            )}
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Products;
