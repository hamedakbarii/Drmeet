export interface ICreateQABody {
  centerId: number;
  centerQuestionAnwsers: {
    text: string;
    question: string;
  }[];
}
