export interface DateTimeStageProps {
  doctorId: number;
  centerId: number;
  onPrevious: () => void;
  onNext: () => void;
  departmentId?: number;
}

export enum DateTimePickKind {
  Closest,
  Custom,
}
