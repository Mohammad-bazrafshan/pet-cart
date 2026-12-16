import { createContext } from "react";
import type { AuthContextValue } from "./AuthContext";

export interface AuthUser {
  id: number | string;
  name: string;
  email: string;
  role?: string;
  approval_status?: string | null;
  phone?: string | null;
  province?: string | null;
  city?: string | null;
  address?: string | null;
  demo?: boolean;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);