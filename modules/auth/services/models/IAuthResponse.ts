export interface IAuthResponse {
  token: {
    token: string;
    expireDate: Date;
  };
}
