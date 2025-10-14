export interface IEditBlogBody {
  id:number;
  title: string;
  summaryText: string;
  text: string;
  imagePath?: string;
  tags: string[];
}
