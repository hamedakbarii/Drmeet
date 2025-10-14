export interface IGetIranProvinceResponse {
  id:number;
  name: string;
  cities: ICitiesList[];
}

type ICitiesList = {
  id:number;
  name: string;
};
