export interface User {
  id: number;
  username: string;
  email: string;
  fullName: string;
  bio?: string;
  profileImageUrl?: string;
  contactNumber?: string;
  location?: string;
  age?: number;
  roles?: Role[];
}

export interface Role {
  id: number;
  roleName: string;
  description?: string;
}