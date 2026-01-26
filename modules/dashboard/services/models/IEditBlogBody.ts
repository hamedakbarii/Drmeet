export interface IEditBlogBody {
  id: number;
  centerId: number;
  title: string;
  summaryText: string;
  text: string;
  picture?: string;
  pictureExtension?: string;
  tags: string[];
}
