export interface IAddBlogBody {
  centerId: number;
  blogCategoryId: number;
  title: string;
  text: string;
  summaryText: string;
  picture: string;
  pictureExtension: string;
  tags: string[];
}
