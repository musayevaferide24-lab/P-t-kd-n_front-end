import { useGetBenefitsQuery } from "./benefitsApi";
import background from "../../assets/WhatsApp Image 2026-12-16 at 22.32.32.jpg";

const Benefits = () => {
  const { data: benefits, isLoading, isError } = useGetBenefitsQuery();

  if (isLoading) {
    return (
      <div
        className="min-h-screen w-full bg-cover bg-center bg-no-repeat text-center py-10 text-[#79552b]"
        style={{ backgroundImage: `url(${background})` }}
      >
        Məlumatlar yüklənir...
      </div>
    );
  }

  if (isError) {
    return (
      <div
        className="min-h-screen w-full bg-cover bg-center bg-no-repeat text-center py-10 text-red-600"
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
      {benefits && benefits.length > 0 ? (
        <div className="flex flex-col gap-5 sm:gap-6">
          {benefits.map((benefit) => (
            <div
              key={benefit.id}
              className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 border border-[#d6c3a3] bg-[#f8f3e9]/95 rounded-xl p-4 sm:p-5 lg:p-6 shadow-sm w-full hover:shadow-lg transition"
            >
              <div className="w-full sm:w-1/3 lg:w-1/4 shrink-0">
                <img
                  src={benefit.image}
                  alt={benefit.title}
                  className="w-full aspect-square object-cover rounded-lg"
                />

                <h2 className="text-center font-semibold text-base sm:text-lg mt-3 text-[#49351f]">
                  {benefit.title}
                </h2>
              </div>

              <div className="flex-1 min-w-0 w-full">
                <p className="text-[#705b43] text-sm sm:text-base leading-6 sm:leading-7">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-[#79552b] text-sm sm:text-base py-8 sm:py-10 bg-[#f8f3e9]/95 rounded-xl">
          Hazırda faydalar haqqında məlumat yoxdur.
        </p>
      )}
    </section>
  );
};

export default Benefits;
