import { useState, type FormEvent } from "react";
import {
  useGetContactInfoQuery,
  useSendContactMessageMutation,
} from "./contactApi";
import background from "../../assets/WhatsApp Image 2026-12-16 at 22.32.32.jpg";

function Contact() {
  const {
    data: contactInfo,
    isLoading: infoLoading,
    isError: infoError,
  } = useGetContactInfoQuery();

  const [sendContactMessage, { isLoading }] = useSendContactMessageMutation();

  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    phone: "",
    email: "",
    product: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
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
      await sendContactMessage({
        ...formData,
        email: formData.email || undefined,
        product: formData.product.trim()
          ? [formData.product.trim()]
          : undefined,
      }).unwrap();

      setStatus("Mesajınız uğurla göndərildi!");

      setFormData({
        name: "",
        surname: "",
        phone: "",
        email: "",
        product: "",
        message: "",
      });
    } catch {
      setStatus("Mesaj göndərilmədi. Yenidən cəhd edin.");
    }
  };

  const inputStyle =
    "w-full min-w-0 rounded-lg border-2 border-[#dfcba8] bg-[#fffdf7]/90 px-4 py-3 text-sm text-[#49351e] placeholder:text-[#a18b6b] outline-none transition focus:border-[#a87927] focus:ring-2 focus:ring-[#a87927]/20";

  return (
    <section
      className="w-full min-h-screen bg-cover bg-center bg-no-repeat px-4 sm:px-6 md:px-8 lg:px-12 2xl:px-16 py-8 sm:py-10 lg:py-16"
      style={{ backgroundImage: `url(${background})` }}
    >
      <h1 className="text-2xl sm:text-3xl font-serif text-[#49351e] mb-8 sm:mb-10">
        Əlaqə
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 lg:gap-12">
        {/* Əlaqə forması */}
        <div className="min-w-0 w-full">
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Adınız *"
                required
                className={inputStyle}
              />

              <input
                type="text"
                name="surname"
                value={formData.surname}
                onChange={handleChange}
                placeholder="Soyadınız *"
                required
                className={inputStyle}
              />
            </div>

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Telefon *"
              required
              className={inputStyle}
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className={inputStyle}
            />

            <div>
              <textarea
                name="product"
                value={formData.product}
                onChange={handleChange}
                placeholder="Maraqlandığınız məhsulları yazın..."
                rows={3}
                className={`${inputStyle} resize-none`}
              />
            </div>

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Mesajınız *"
              required
              rows={5}
              className={`${inputStyle} resize-none`}
            />

            <button
              type="submit"
              disabled={isLoading}
              className="w-full sm:w-auto rounded-lg bg-[#a87927] px-8 py-3 text-sm font-medium uppercase tracking-wider text-white transition hover:bg-[#8e641f] active:scale-[0.98] disabled:opacity-50"
            >
              {isLoading ? "Göndərilir..." : "Əlaqə saxla"}
            </button>

            {status && <p className="text-sm text-[#715b3c]">{status}</p>}
          </form>
        </div>

        {/* Əlaqə məlumatları */}
        <div className="space-y-6 sm:space-y-7 min-w-0 w-full">
          {infoLoading ? (
            <p className="text-gray-500">Məlumatlar yüklənir...</p>
          ) : infoError ? (
            <p className="text-red-500">Əlaqə məlumatları yüklənmədi.</p>
          ) : contactInfo ? (
            <>
              <div>
                <h2 className="text-base sm:text-lg font-serif text-[#49351e] mb-2">
                  Telefon
                </h2>
                <p className="text-sm text-gray-600 break-words">
                  {contactInfo.phone}
                </p>
              </div>

              <div>
                <h2 className="text-base sm:text-lg font-serif text-[#49351e] mb-2">
                  Email
                </h2>
                <p className="text-sm text-gray-600 break-words">
                  {contactInfo.email}
                </p>
              </div>

              {(contactInfo.instagram || contactInfo.facebook) && (
                <div>
                  <h2 className="text-base sm:text-lg font-serif text-[#49351e] mb-2">
                    Sosial şəbəkələr
                  </h2>

                  <div className="flex flex-wrap gap-4 sm:gap-5 text-sm">
                    {contactInfo.instagram && (
                      <a
                        href={contactInfo.instagram}
                        target="_blank"
                        rel="noreferrer"
                        className="text-gray-600 hover:text-[#a87927]"
                      >
                        Instagram
                      </a>
                    )}

                    {contactInfo.facebook && (
                      <a
                        href={contactInfo.facebook}
                        target="_blank"
                        rel="noreferrer"
                        className="text-gray-600 hover:text-[#a87927]"
                      >
                        Facebook
                      </a>
                    )}
                  </div>
                </div>
              )}
            </>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export default Contact;
