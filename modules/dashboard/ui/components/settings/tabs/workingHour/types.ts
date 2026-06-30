interface IAddWorkingHour {
  centerId: number;
  dayOfWeek: number;
  title: string;
  startTime: string;
  endTime: string;
  isClosed: boolean;
  description: string;
}

export type { IAddWorkingHour };
