export interface IRegisterResnponse {
  token: {
    token: string;
    expireDate: Date;
  };
  // patientInfo: {
  //   patientId: number;
  //   firstName: string;
  //   lastName: string;
  //   picture?: string;
  // };
}
