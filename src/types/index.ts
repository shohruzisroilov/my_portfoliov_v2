export interface Post {
  id: string;
  slug: string;
  title: string;
  content: string;
  date: Date | string;
  published: boolean;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface Stats {
  totalPosts: number;
}
