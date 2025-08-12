"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useCallback,
} from "react";
import { DialogUI } from "./dialogUI";
import { ButtonUI } from "./buttonUI";

interface ConfirmOptions {
  description: string;
}

interface ConfirmContextType {
  confirm: (options: ConfirmOptions) => Promise<void>;
}

const ConfirmContext = createContext<ConfirmContextType | undefined>(undefined);

export const ConfirmProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<{
    open: boolean;
    description: string;
    resolve?: () => void;
    reject?: () => void;
  }>({
    open: false,
    description: "",
  });

  const confirm = useCallback((options: ConfirmOptions) => {
    return new Promise<void>((resolve, reject) => {
      setState({
        open: true,
        description: options.description,
        resolve,
        reject,
      });
    });
  }, []);

  const handleClose = useCallback(() => {
    if (state.reject) state.reject();
    setState((s) => ({ ...s, open: false }));
  }, [state]);

  const handleConfirm = useCallback(() => {
    if (state.resolve) state.resolve();
    setState((s) => ({ ...s, open: false }));
  }, [state]);

  return (
    <ConfirmContext.Provider value={{ confirm }}>
      {children}
      <DialogUI open={state.open} onClose={handleClose} maxWidth="sm">
        <div className="space-y-10 px-2 py-5 pb-3">
          <p className="text-lg lg:text-base text-justify">
            {state.description} (این عملیات غیرقابل بازگشت)
          </p>
          <div className="flex flex-1 gap-2">
            <ButtonUI
              color="success"
              onClick={handleConfirm}
              className="!text-base !px-6"
            >
              تائید
            </ButtonUI>
            <ButtonUI
              color="error"
              onClick={handleClose}
              className="!text-base !px-6"
            >
              لغو
            </ButtonUI>
          </div>
        </div>
      </DialogUI>
    </ConfirmContext.Provider>
  );
};

export const useConfirm = () => {
  const context = useContext(ConfirmContext);
  if (!context) {
    throw new Error("useConfirm must be used within a ConfirmProvider");
  }
  return context.confirm;
};
