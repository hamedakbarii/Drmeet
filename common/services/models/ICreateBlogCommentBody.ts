export interface ICreateBlogCommentBody {
  blogId: number;
  subject: string;
  text: string;
  score: number;
}
