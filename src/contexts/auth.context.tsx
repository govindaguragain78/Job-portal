"use client";

import React from "react";
import {
  ILoginData,
  IUser,
} from "@/types/auth.types";

type TAuthContext = {
  user: IUser | null;
  isLoading: boolean;
  logout: () => void;
  login: (data: ILoginData) => void;
};

const initialValue: TAuthContext = {
  user: null,
  isLoading: false,
  logout: () => {},
  login: () => {},
};

const AuthContext =
  React.createContext<TAuthContext>(
    initialValue
  );

export const useAuth = () => {
  return React.useContext(AuthContext);
};

export default AuthContext;