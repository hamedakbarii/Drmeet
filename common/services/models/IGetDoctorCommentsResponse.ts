import { IPagination } from "@/constants/types";

export interface IGetDoctorCommentsResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  comment: {
    id: number;
    name: string;
    picture: string | null;
    subject: string;
    email: string;
    text: string;
    score: number;
    status: boolean;
    createDate: string;
  };
  behaviorScore: number;
  treatmentQualityScore: number;
  economicEfficiencyScore: number;
  recoveryScore: number;
};
