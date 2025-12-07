import { CenterProfile } from "@/constants/enums/centerProfile";

export type ICtxValue = {
  states: {
    isLoading: boolean;
    currentTab: CenterProfile;
  };
  actions: {
    setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
    setCurrentTab: React.Dispatch<React.SetStateAction<CenterProfile>>;
  };
  handlers: {};
};
