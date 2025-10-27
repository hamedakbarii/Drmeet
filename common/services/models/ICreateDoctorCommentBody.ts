export interface ICreateDoctorCommentBody {
  doctorId: number;
  subject: string;
  text: string;
  score: number;
  behaviorScore: number;
  treatmentQualityScore: number;
  economicEfficiencyScore: number;
  recoveryScore: number;
}
