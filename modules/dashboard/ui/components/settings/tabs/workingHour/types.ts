interface IWorkingHour {
  id?: number;
  centerId?: number;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  isClosed: boolean;
  isOpen24Hours: boolean;
}

interface IFormData {
  workingHours: IWorkingHour[];
}

interface IAddWorkingHourItem {
  dayOfWeek: number;
  startTime: string | null;
  endTime: string | null;
  isClosed: boolean;
  isOpen24Hours: boolean;
}

interface IAddWorkingHour {
  centerId: number;
  items: IAddWorkingHourItem[];
}

interface IUpdateWorkingHourItem {
  id: number;
  startTime: string | null;
  endTime: string | null;
  isClosed: boolean;
  isOpen24Hours: boolean;
}

interface IUpdateWorkingHour {
  centerId: number;
  items: IUpdateWorkingHourItem[];
}

interface IProps {
  centerId: number;
  onClose: () => void;
}

export type {
  IAddWorkingHour,
  IAddWorkingHourItem,
  IFormData,
  IProps,
  IUpdateWorkingHour,
  IUpdateWorkingHourItem,
  IWorkingHour,
};
