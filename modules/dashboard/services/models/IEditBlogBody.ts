export interface IEditBlogBody {
  id: string;
  title: string;
  text: string;
  imagePath?: string;
  tags: string[];
}
