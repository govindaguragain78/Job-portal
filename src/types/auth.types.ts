export enum UserRole {
  JOB_SEEKER = "JOB_SEEKER",
  EMPLOYER = "EMPLOYER",
}

export interface IUser {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  location?: string;
  skills?: string[];
  bio?: string;
  profileImage?: {
    path: string;
    public_id: string;
  } | null;
  resume?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface IRegisterData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: UserRole;
}

export interface IRegisterRequest {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export interface ILoginData {
  email: string;
  password: string;
}