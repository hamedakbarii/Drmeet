export const Gender = {
  Male: 1,
  Female: 2,
} as const;

export type IGender = (typeof Gender)[keyof typeof Gender];
