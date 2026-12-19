import { useParams, Link } from "react-router";
import { useGetProductByIdQuery } from "./productsApi";
import background from "../../assets/WhatsApp Image 2026-12-16 at 22.32.32.jpg";

const ProductsDetail = () => {
  const { id } = useParams();

  const {
    data: product,
    isLoading,
    isError,
  } = useGetProductByIdQuery(Number(id));

  if (isLoading) {
    return (
      <section
        className="w-full min-h-screen bg-cover bg-center bg-no-repeat px-4 sm:px-6 md:px-8 lg:px-12 2xl:px-16 py-8 sm:py-10 lg:py-12 text-center text-[#79552b]"
        style={{ backgroundImage: `url(${background})` }}
      >
        Yüklənir...
      </section>
    );
  }

  if (isError || !product) {
    return (
      <section
        className="w-full min-h-screen bg-cover bg-center bg-no-repeat px-4 sm:px-6 md:px-8 lg:px-12 2xl:px-16 py-8 sm:py-10 lg:py-12 text-center text-red-600"
        style={{ backgroundImage: `url(${background})` }}
      >
        Məhsul tapılmadı!
      </section>
    );
  }

  return (
    <section
      className="w-full min-h-screen bg-cover bg-center bg-no-repeat px-4 sm:px-6 md:px-8 lg:px-12 2xl:px-16 py-8 sm:py-10 lg:py-12"
      style={{ backgroundImage: `url(${background})` }}
    >
      <Link
        to="/products"
        className="text-[#79552b] hover:text-[#49351f] transition font-medium"
      >
        ← Məhsullara qayıt
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 mt-8">
        <div className="bg-[#fffaf0]/95 border border-[#d6c3a3] rounded-xl p-4 sm:p-6 shadow-sm">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-64 sm:h-80 md:h-96 object-contain"
          />
        </div>

        <div className="bg-[#f8f3e9]/95 border border-[#d6c3a3] rounded-xl p-5 sm:p-7 lg:p-8 flex flex-col justify-center shadow-sm">
          <p className="text-[#92764f] mb-3 text-sm sm:text-base">
            {product.category}
          </p>

          <h1 className="text-2xl sm:text-3xl font-bold mb-5 text-[#49351f]">
            {product.title}
          </h1>

          <p className="text-[#705b43] leading-7 mb-6 text-sm sm:text-base">
            {product.description}
          </p>

          <p className="text-2xl sm:text-3xl font-bold mb-6 text-[#79552b]">
            ${product.price}
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProductsDetail;
