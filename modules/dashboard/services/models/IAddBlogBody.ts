export interface IAddBlogBody {
  title: string;
  text: string;
  summaryText: string;
  imagePath?: string;
  tags: string[];
}
