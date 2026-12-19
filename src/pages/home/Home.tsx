import { Link } from "react-router";
import { useGetProductQuery } from "../products/productsApi";
import { useGetHomeQuery, useGetCategoriesQuery } from "./homeApi";
import heroBanner from "../../assets/WhatsApp Image 2026-12-19 at 01.40.22.jpeg";

const Home = () => {
  const {
    data: home,
    isLoading: homeLoading,
    isError: homeError,
  } = useGetHomeQuery();

  const {
    data: categories,
    isLoading: categoriesLoading,
    isError: categoriesError,
  } = useGetCategoriesQuery();

  const { data: products, isLoading, isError } = useGetProductQuery();

  return (
    <div className="w-full min-h-screen bg-[#faf8f3] text-stone-800 overflow-x-hidden">
      {/* HERO BANNER */}
      {homeLoading ? (
        <div className="py-20 text-center">Yüklənir...</div>
      ) : homeError ? (
        <div className="py-20 text-center text-red-600">
          Ana səhifə məlumatları yüklənmədi.
        </div>
      ) : home ? (
        <section className="relative min-h-[400px] sm:min-h-[480px] md:min-h-[540px] lg:min-h-[600px] flex items-center overflow-hidden">
          <img
            src={heroBanner}
            alt={home.title}
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 2xl:px-16 py-12 sm:py-16 md:py-20">
            <div className="w-full max-w-xl text-black space-y-4 sm:space-y-5 md:space-y-6">
              <p className="uppercase tracking-[2px] sm:tracking-[3px] md:tracking-[4px] text-[11px] sm:text-xs md:text-sm">
                {home.subtitle}
              </p>

              <h1 className="text-3xl min-[400px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif leading-tight">
                {home.title}
              </h1>

              <p className="text-sm sm:text-base md:text-lg text-black max-w-md leading-relaxed">
                {home.description}
              </p>

              <Link
                to="/products"
                className="inline-block bg-[#a8753d] hover:bg-[#895c2e] text-white px-5 sm:px-7 md:px-9 py-3 sm:py-4 uppercase tracking-wider text-xs sm:text-sm transition"
              >
                Məhsullara bax
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      {/* CATEGORIES */}
      <section className="w-full px-5 sm:px-8 lg:px-12 2xl:px-16 py-10 sm:py-12 md:py-16">
        <div className="text-center mb-7 sm:mb-8 md:mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif">
            Kateqoriyalar
          </h2>
        </div>

        {categoriesLoading && (
          <p className="text-center">Kateqoriyalar yüklənir...</p>
        )}

        {categoriesError && (
          <p className="text-center text-red-600">Kateqoriyalar yüklənmədi.</p>
        )}

        <div className="grid grid-cols-2 min-[480px]:grid-cols-3 md:grid-cols-5 gap-x-3 gap-y-6 sm:gap-x-5 sm:gap-y-8 md:gap-8">
          {categories
            ?.sort((a, b) => a.order - b.order)
            .map((category) => (
              <Link
                to={category.path}
                key={category.id}
                className="flex flex-col items-center gap-2 sm:gap-3 group min-w-0"
              >
                <div className="w-20 h-20 min-[400px]:w-24 min-[400px]:h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>

                <span className="text-[11px] sm:text-xs md:text-sm tracking-wider uppercase text-center group-hover:text-[#a8753d] transition">
                  {category.name}
                </span>
              </Link>
            ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="w-full bg-[#f8f3e9] py-10 sm:py-12 md:py-16 px-5 sm:px-8 lg:px-12 2xl:px-16">
        <div className="w-full">
          <div className="flex justify-between items-center sm:items-end mb-6 sm:mb-8 md:mb-10 gap-3">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#5c4025]">
              Məhsullarımız
            </h2>

            <Link
              to="/products"
              className="hidden sm:block text-sm border-b border-[#79552b] text-[#79552b] pb-1 whitespace-nowrap"
            >
              Hamısına bax
            </Link>
          </div>

          {isLoading && <p className="text-[#79552b]">Yüklənir...</p>}

          {isError && <p className="text-red-600">Məhsullar yüklənmədi!</p>}

          <div className="grid grid-cols-1 min-[400px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
            {products?.slice(0, 4).map((product) => (
              <Link
                to={`/products/${product.id}`}
                key={product.id}
                className="group bg-[#fffaf0] border border-[#d6c3a3] rounded-xl shadow-sm min-w-0 overflow-hidden hover:shadow-lg hover:bg-white transition duration-300"
              >
                <div className="overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-40 min-[400px]:h-44 sm:h-48 md:h-56 lg:h-64 object-contain p-2 sm:p-4 group-hover:scale-105 transition duration-500"
                  />
                </div>

                <div className="text-center px-2 py-3 sm:px-3 sm:py-4">
                  <h3 className="font-medium text-xs sm:text-sm md:text-base line-clamp-2 text-[#49351f]">
                    {product.title}
                  </h3>

                  <p className="mt-2 font-bold text-sm sm:text-base text-[#79552b]">
                    ${product.price}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <Link
            to="/products"
            className="sm:hidden block w-fit mx-auto mt-7 text-sm border-b border-[#79552b] text-[#79552b] pb-1"
          >
            Hamısına bax
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
