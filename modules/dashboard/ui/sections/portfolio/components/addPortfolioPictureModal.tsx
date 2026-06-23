import { ButtonUI } from "@/common/ui/buttonUI";
import { useState } from "react";
import toast from "react-hot-toast";

interface AddPictureModalProps {
  onClose: () => void;
  onAdd: (values: {
    picture: string;
    pictureExtension: string;
    pictureType: number;
  }) => void;
  isAdding: boolean;
}

const AddPortfolioPictureModal = ({
  onClose,
  onAdd,
  isAdding,
}: AddPictureModalProps) => {
  const [picture, setPicture] = useState<string>("");
  const [pictureType, setPictureType] = useState<number>(1);
  const [preview, setPreview] = useState<string>("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      setPicture(base64String);
      setPreview(base64String);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = () => {
    if (!picture) {
      toast.error("لطفاً یک تصویر انتخاب کنید");
      return;
    }

    const extension =
      picture.split(",")[0].split("/")[1]?.split(";")[0] || "jpg";

    onAdd({
      picture,
      pictureExtension: `.${extension}`,
      pictureType,
    });
  };

  return (
    <div className="space-y-4 p-4">
      {preview && (
        <div className="flex justify-center">
          <img
            src={preview}
            alt="پیش‌نمایش"
            className="w-40 h-40 object-cover rounded-lg border border-gray-200"
          />
        </div>
      )}

      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-gray-700">
          انتخاب تصویر
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-gray-700">نوع تصویر</label>
        <select
          value={pictureType}
          onChange={(e) => setPictureType(Number(e.target.value))}
          className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value={1}>تصویر اصلی</option>
          <option value={2}>گالری</option>
          <option value={3}>اسلایدر</option>
        </select>
      </div>

      {/* دکمه‌ها */}
      <div className="flex justify-end gap-2 pt-4 border-t">
        <ButtonUI
          onClick={onClose}
          className="!bg-gray-200 !text-gray-700 hover:!bg-gray-300"
          disabled={isAdding}
        >
          لغو
        </ButtonUI>
        <ButtonUI
          onClick={handleSubmit}
          className="!bg-blue-600 !text-white hover:!bg-blue-700"
          loading={isAdding}
          disabled={isAdding}
        >
          افزودن
        </ButtonUI>
      </div>
    </div>
  );
};

export default AddPortfolioPictureModal;
