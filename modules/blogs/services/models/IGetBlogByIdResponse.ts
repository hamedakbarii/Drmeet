// TODO: Add proper type

export interface IGetBlogByIdResponse {
  id: number;
  summaryText: string;
  title: string;
  text: string;
  readTime: string;
  imagePath: string;
  // picture: string;
  // pictureExtension: string;
  author: IAuthor;
  tags: string;
  createDate: string;
  comment: IComment[];
}

type IAuthor = {
  name: string;
  countOfBlog: number;
  imagePath: string | null;
};

type IComment = {
  id: number;
  comment: string;
  author: IAuthor;
  createDate: Date;
  likes: number;
};
