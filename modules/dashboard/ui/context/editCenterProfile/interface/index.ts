import { CenterProfile } from "@/constants/enums/centerProfile";

export type ICtxValue = {
  states: {
    isLoading: boolean;
    tab: CenterProfile;
  };
  actions: {
    setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
    setTab: React.Dispatch<React.SetStateAction<CenterProfile>>;
  };
  handlers: {};
};
