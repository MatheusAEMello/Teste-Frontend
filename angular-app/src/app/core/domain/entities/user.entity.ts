export interface User {
  id: number;
  name: string;
  email: string;
  gender: 'male' | 'female';
  status: 'active' | 'inactive';
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface CreateUser {
  name: string;
  email: string;
  gender: 'male' | 'female';
  status: 'active' | 'inactive';
}

export interface UpdateUser {
  name?: string;
  email?: string;
  gender?: 'male' | 'female';
  status?: 'active' | 'inactive';
}

export interface UserSearchParams {
  page?: number;
  per_page?: number;
  name?: string;
  email?: string;
  gender?: 'male' | 'female';
  status?: 'active' | 'inactive';
}

