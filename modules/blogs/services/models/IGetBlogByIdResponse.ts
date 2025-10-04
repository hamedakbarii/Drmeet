// TODO: Add proper type

export interface IGetBlogByIdResponse {
  id: string;
  summaryText: string;
  title: string;
  text: string;
  readTime: string;
  imagePath?: string;
  author: IAuthor;
  tags: string;
  createDate: string;
  comment: IComment[];
}

type IAuthor = {
  name: string;
  countOfBlog: number;
  imagePath?: string;
};

type IComment = {
  id: string;
  comment: string;
  author: IAuthor;
  createDate: Date;
  likes: number;
};
