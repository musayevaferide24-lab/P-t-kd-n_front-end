import { Link } from "react-router";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <h3 className="text-3xl font-semibold text-gray-800 mb-4">
        Səhifə tapılmadı
      </h3>

      <Link
        to={"/"}
        className="bg-amber-700 text-white px-6 py-2 rounded-md hover:bg-amber-800 transition"
      >
        Ana səhifəyə keç
      </Link>
    </div>
  );
};

export default NotFound;
