export interface IAddBlogBody {
  centerId: number;
  title: string;
  text: string;
  summaryText: string;
  imagePath?: string;
  tags: string[];
}
