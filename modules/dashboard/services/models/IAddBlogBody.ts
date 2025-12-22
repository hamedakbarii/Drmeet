export interface IAddBlogBody {
  centerId: number;
  title: string;
  text: string;
  summaryText: string;
  picture: string;
  pictureExtension: string;
  tags: string[];
}
