const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

const stripBase64Prefix = (value: string) =>
  value.replace(/^data:[^;,]+;base64,/, "");

const getPictureExtension = (path: string) => {
  const cleanPath = (path || "").split(/[?#]/)[0];
  const extension = cleanPath.substring(cleanPath.lastIndexOf("."));

  return extension.length > 1 && !extension.includes("/")
    ? extension.toLowerCase()
    : ".png";
};

const getImageUrl = (path: string) => {
  if (!path) return "";
  if (/^(https?:\/\/|data:)/i.test(path)) return path;

  return `${BASE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
};

const fileHelper = () => {
  const toBase64 = (file: File): Promise<string> =>
    new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = (error) => reject(error);
    });

  const toBase64FromPath = async (path: string): Promise<string> => {
    if (!path) return "";

    if (path.startsWith("data:")) return stripBase64Prefix(path);

    const response = await fetch(
      `/api/image-to-base64?path=${encodeURIComponent(path)}`,
      { cache: "no-store" },
    );
    if (!response.ok) throw new Error("خطا در بارگذاری تصویر");

    const data = (await response.json()) as { base64?: string };

    return stripBase64Prefix(data.base64 ?? "");
  };

  return {
    toBase64,
    toBase64FromPath,
    stripBase64Prefix,
    getPictureExtension,
    getImageUrl,
  };
};

export default fileHelper;
