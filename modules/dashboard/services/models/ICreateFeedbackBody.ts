export interface ICreateFeedbackBody {
  centerId: number;
  feedback: {
    parentId?: number;
    text: string;
    type: string;
    positivePoints: {
      message: string;
    }[];
    negativePoints: {
      message: string;
    }[];
  }[];
}
