export interface IGetIranProvinceResponse {
  id: string;
  name: string;
  cities: ICitiesList[];
}

type ICitiesList = {
  id: string;
  name: string;
};
