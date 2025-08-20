// TODO: Add proper type

export interface IGetBlogByIdResponse {
  id: string;
  title: string;
  text: string;
  imagePath?: string;
  author: IAuthor;
  tags: string;
  createDate: string;
  comments: IComment[];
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
