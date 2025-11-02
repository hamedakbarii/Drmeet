export interface IGetBlogCommentsParams {
  Q?: string;
  BlogId: number;
  UserId?: number;
  // TODO: Make all PageNumber and PageSize optional to Match backend
  PageNumber?: number;
  PageSize?: number;
}
