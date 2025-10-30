export interface ICreateQABody {
  centerId: number;
  questionAnswer: {
    parentId?: number;
    text: string;
    type: string;
    positivePoints: {
      message: string;
    }[];
    negativePoints: {
      message: string;
    }[];
    createDate: string;
  }[];
}
