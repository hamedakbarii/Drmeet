interface IAddWorkingHour {
  CenterId: number;
  DayOfWeek: number;
  Title: string;
  StartTime: string;
  EndTime: string;
  IsClosed: boolean;
  Description: string;
}

interface IWorkingHour {
  centerId: number;
  dayOfWeek: number;
  title: string;
  startTime: string;
  endTime: string;
  isClosed: boolean;
  description: string;
}

interface IFormData {
  workingHours: IWorkingHour[];
}

interface IProps {
  centerId: number;
  onClose: () => void;
}

export type { IAddWorkingHour, IFormData, IProps };
