import { useGetAboutQuery } from "./aboutApi";

function About() {
  const { data: aboutItems, isLoading, isError } = useGetAboutQuery();

  if (isLoading) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-[#f5f4ef] text-[#79552b]">
        Məlumatlar yüklənir...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-[#f5f4ef] text-red-600">
        Məlumatları yükləmək mümkün olmadı.
      </div>
    );
  }

  return (
    <section className="w-full min-h-screen bg-[#f5f4ef] px-4 sm:px-6 md:px-10 lg:px-16 py-10 sm:py-14 lg:py-16">
      {aboutItems && aboutItems.length > 0 ? (
        <div className="max-w-6xl mx-auto flex flex-col gap-16 sm:gap-24">
          {aboutItems.map((item, index) => (
            <div
              key={item.id}
              className={`w-full flex flex-col sm:flex-row items-center gap-6 sm:gap-10 lg:gap-14 ${
                index % 2 !== 0 ? "sm:flex-row-reverse" : ""
              }`}
            >
              <div className="w-full sm:w-1/2">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>

              <div className="w-full sm:w-1/2 flex flex-col items-start">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#49351f] leading-tight mb-4">
                  {item.title}
                </h2>

                <p className="text-[#705b43] text-sm sm:text-base leading-7">
                  {item.description}
                </p>

                {item.linkUrl && item.linkTitle && (
                  <a
                    href={item.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-6 bg-[#a8753d] hover:bg-[#8f612f] text-white text-sm sm:text-base font-medium px-6 py-3 transition"
                  >
                    {item.linkTitle}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-[#79552b] text-sm sm:text-base py-8">
          Hazırda haqqımızda bölməsində məlumat yoxdur.
        </p>
      )}
    </section>
  );
}

export default About;
