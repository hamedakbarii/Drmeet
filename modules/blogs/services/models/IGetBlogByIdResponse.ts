// TODO: Add proper type

export interface IGetBlogByIdResponse {
  id: string;
  title: string;
  text: string;
  tags: string[];
  picture?: string;
  readTime: number;
  createDate: Date;
  author: IAuthor;
  comments: IComment[];
}

type IAuthor = {
  id: string;
  fullName: string;
  picture?: string;
};

type IComment = {
  id: string;
  comment: string;
  author: IAuthor;
  createDate: Date;
  likes: number;
};
