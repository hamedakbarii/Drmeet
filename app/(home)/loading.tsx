import { ICONS } from "@/constants/icons";

export default function Loading() {
  return (
    <div className="fixed flex items-center justify-center h-full w-full bg-white-400 rounded-md bg-clip-padding backdrop-filter backdrop-blur-sm bg-opacity-100 border border-gray-100">
      <ICONS.Loader className="text-secondary size-10 !animate-spin" />
    </div>
  );
}
