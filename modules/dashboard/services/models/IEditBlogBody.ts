export interface IEditBlogBody {
  id: string;
  title: string;
  summaryText: string;
  text: string;
  imagePath?: string;
  tags: string[];
}
