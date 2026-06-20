import { TextFieldUI } from "@/common/ui/textFieldUI";

const Sidebar = () => {
  return (
    <div className="w-[45%] h-full p-4 rounded-lg border border-gray-300">
      <div className="w-full flex items-center gap-2">
        <span className="w-24">عنوان :</span>
        <TextFieldUI
          label="جستجو بر اساس عنوان مقاله"
          debounced
          queryKey="title"
        />
      </div>
    </div>
  );
};

export default Sidebar;
