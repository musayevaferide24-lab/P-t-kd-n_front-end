import { useEffect, useState, type ChangeEvent } from "react";

interface ImageUploadProps {
  currentImage?: string;
  onChange: (imageUrl: string) => void;
}

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const ImageUpload = ({ currentImage, onChange }: ImageUploadProps) => {
  const [preview, setPreview] = useState(currentImage || "");
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    setPreview(currentImage || "");
  }, [currentImage]);

  const handleChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];

    if (!selectedFile) return;

    if (!selectedFile.type.startsWith("image/")) {
      alert("Zəhmət olmasa şəkil faylı seçin!");
      e.target.value = "";
      return;
    }
    if (!(selectedFile instanceof Blob)) {
      alert("Şəkil faylı düzgün seçilməyib. Yenidən cəhd et.");
      e.target.value = "";
      return;
    }

    const temporaryUrl = URL.createObjectURL(selectedFile);
    setPreview(temporaryUrl);

    const formData = new FormData();
    formData.append("image", selectedFile);

    try {
      setUploading(true);

      const response = await fetch(`${API_URL}/upload/image`, {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Şəkil yüklənmədi.");
      }

      setPreview(data.url);
      onChange(data.url);

      alert("Şəkil uğurla yükləndi!");
    } catch (error) {
      console.error("Şəkil yükləmə xətası:", error);
      setPreview(currentImage || "");
      alert(
        error instanceof Error
          ? error.message
          : "Şəkil yüklənərkən xəta baş verdi!",
      );
    } finally {
      URL.revokeObjectURL(temporaryUrl);
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="grid gap-3">
      <label className="font-medium">Şəkil əlavə et</label>

      <input
        type="file"
        accept="image/png, image/jpeg, image/webp"
        onChange={handleChange}
        disabled={uploading}
        className="rounded-lg bg-slate-800 p-3 file:mr-4 file:rounded-lg file:border-0 file:bg-amber-500 file:px-4 file:py-2 file:font-semibold file:text-black"
      />

      {uploading && <p className="text-sm text-amber-400">Şəkil yüklənir...</p>}

      {preview && (
        <div className="rounded-lg border border-slate-700 p-3">
          <p className="mb-2 text-sm text-slate-400">Şəklin önizləməsi:</p>

          <img
            src={preview}
            alt="Seçilmiş şəkil"
            className="h-48 w-full rounded-lg object-cover"
          />
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
