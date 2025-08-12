import { ICONS } from "../icons";

export enum WorkTypeIconTypes {
  HOSPITAL = "lucide-hospital",
  PHONE = "lucide-phone",
  MESSAGE = "lucide-message-circle",
  VIDEO = "lucide-video",
}

const WorkTypeICONS = {
  [WorkTypeIconTypes.HOSPITAL]: ICONS.Hospital,
  [WorkTypeIconTypes.PHONE]: ICONS.Call,
  [WorkTypeIconTypes.MESSAGE]: ICONS.Chat,
  [WorkTypeIconTypes.VIDEO]: ICONS.Video,
} as const;

type IWorkTypeICONS = keyof typeof WorkTypeICONS;

export { WorkTypeICONS, type IWorkTypeICONS };
