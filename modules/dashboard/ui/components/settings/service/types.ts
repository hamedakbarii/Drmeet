interface IcenterSetting {
  centerStatisticsIsActive: boolean;
  sliderIsActive: boolean;
  centerInfoIsActive: boolean;
  doctorsIsActive: boolean;
  departmentIsActive: boolean;
  insuranceIsActive: boolean;
  supplementaryIsActive: boolean;
  servicesIsActive: boolean;
  imageGalleryIsActive: boolean;
  biographyIsActive: boolean;
  frequentlyQuestionIsActive: boolean;
  locationIsActive: boolean;
  articlesIsActive: boolean;
  commentsIsActive: boolean;
  socialIsActive: boolean;
  portfolioIsActive: boolean;
}

export interface ICenterHomePageSetting {
  id: number;
  name: string;
  isActive: boolean;
  displayOrder: number;
}

export default IcenterSetting;
