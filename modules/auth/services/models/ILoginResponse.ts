export interface ILoginResponse {
  token: {
    token: string;
    expireDate: Date;
  };
  patientInfo: {
    patientId: number;
    firstName: string;
    lastName: string;
    birthDate?: Date;
    picture?: string;
  };
  centers?: [
    {
      name: string;
      centerId: string;
    }
  ];
}
