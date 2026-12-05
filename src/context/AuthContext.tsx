import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import axios from "axios";
import { api, getApiErrorMessage } from "../api/client";
import { AuthContext, type AuthUser } from "./AuthContextValue";

export type { AuthUser };

interface AuthCredentials {
  email: string;
  password: string;
}

interface RegistrationData extends AuthCredentials {
  name: string;
}

interface AuthResponse {
  user: AuthUser;
}

export interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  login: (credentials: AuthCredentials) => Promise<AuthUser>;
  register: (details: RegistrationData) => Promise<AuthUser>;
  logout: () => Promise<void>;
  enterDemo: () => void;
}

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const demoAllowed = import.meta.env.DEV;

  const [user, setUser] = useState<AuthUser | null>(() => {
    if (
      !demoAllowed ||
      sessionStorage.getItem("petcart.demoSession") !== "true"
    ) {
      return null;
    }

    return {
      id: "demo-owner",
      name: "کاربر مهمان",
      email: "demo@petcart.local",
      demo: true,
    };
  });

  const [loading, setLoading] = useState(
    () =>
      !(
        demoAllowed && sessionStorage.getItem("petcart.demoSession") === "true"
      ),
  );

  useEffect(() => {
    let active = true;

    // پاک‌سازی کلیدهای قدیمی احتمالی از نسخه‌های قبلی
    localStorage.removeItem("petcard.token");
    localStorage.removeItem("petcard_user");

    if (
      demoAllowed &&
      sessionStorage.getItem("petcart.demoSession") === "true"
    ) {
      return () => {
        active = false;
      };
    }

    api
      .get<AuthUser>("/auth/me")
      .then(({ data }) => {
        if (
          active &&
          !(
            demoAllowed &&
            sessionStorage.getItem("petcart.demoSession") === "true"
          )
        ) {
          setUser(data);
        }
      })
      .catch((error: unknown) => {
        if (
          active &&
          !(axios.isAxiosError(error) && error.response?.status === 401)
        ) {
          console.error(
            "Unable to restore the PetCart session:",
            getApiErrorMessage(error),
          );
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [demoAllowed]);

  const login = useCallback(async (credentials: AuthCredentials) => {
    const response = await api.post<AuthResponse>("/auth/login", credentials);

    sessionStorage.removeItem("petcart.demoSession");
    localStorage.removeItem("petcard.token");
    localStorage.removeItem("petcard_user");

    setUser(response.data.user);
    return response.data.user;
  }, []);

  const register = useCallback(async (details: RegistrationData) => {
    const response = await api.post<AuthResponse>("/auth/register", details);

    sessionStorage.removeItem("petcart.demoSession");
    localStorage.removeItem("petcard.token");
    localStorage.removeItem("petcard_user");

    setUser(response.data.user);
    return response.data.user;
  }, []);

  const logout = useCallback(async () => {
    const isDemoUser =
      Boolean(user?.demo) ||
      sessionStorage.getItem("petcart.demoSession") === "true";

    try {
      if (!isDemoUser) {
        await api.post("/auth/logout");
      }
    } catch (error) {
      console.error(
        "Logout request failed:",
        getApiErrorMessage(error),
      );
    } finally {
      localStorage.removeItem("petcard.token");
      localStorage.removeItem("petcard_user");
      sessionStorage.removeItem("petcart.demoSession");
      setUser(null);
      setLoading(false);
    }
  }, [user?.demo]);

  const enterDemo = useCallback(() => {
    if (!demoAllowed) return;

    sessionStorage.setItem("petcart.demoSession", "true");
    setUser({
      id: "demo-owner",
      name: "کاربر مهمان",
      email: "demo@petcart.local",
      demo: true,
    });
  }, [demoAllowed]);

  const value = useMemo(
    () => ({ user, loading, login, register, logout, enterDemo }),
    [user, loading, login, register, logout, enterDemo],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}