interface IGetAllPortfolio {
  centerId?: number | null;
  doctorId?: number;
  pageNumber?: number;
  pageSize?: number;
}

interface ICreatePortfolio {
  title: string;
  centerServiceId: number;
  doctorId?: number | null;
  picture: string;
  pictureExtension: string;
}

interface IPortfolioPicture {
  id: number;
  picture: string;
  pictureType: number;
  pictureExtension: string;
}

interface IGetAllByPortfolioResponse {
  list: IPortfolioPicture[];
  totalCount: number;
}

export type {
  IGetAllPortfolio,
  ICreatePortfolio,
  IPortfolioPicture,
  IGetAllByPortfolioResponse,
};
