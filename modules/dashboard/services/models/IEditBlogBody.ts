export interface IEditBlogBody {
  id: number;
  centerId: number;
  title: string;
  summaryText: string;
  text: string;
  imagePath?: string;
  tags: string[];
}
