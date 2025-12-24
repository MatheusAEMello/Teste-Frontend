export interface Post {
  id: number;
  user_id: number;
  title: string;
  body: string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface CreatePost {
  user_id: number;
  title: string;
  body: string;
}

export interface UpdatePost {
  user_id?: number;
  title?: string;
  body?: string;
}

export interface PostSearchParams {
  page?: number;
  per_page?: number;
  user_id?: number;
  title?: string;
}

