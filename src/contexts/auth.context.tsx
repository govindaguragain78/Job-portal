"use client";

import { createContext, useContext } from "react";
import { IUser } from "@/types/auth.types";

interface IAuthContext {
  user: IUser | null;
  isLoading: boolean;
}

const AuthContext = createContext<IAuthContext>({
  user: null,
  isLoading: true,
});

export const useAuth = () => {
  return useContext(AuthContext);
};

export default AuthContext;