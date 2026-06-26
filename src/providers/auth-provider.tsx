"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { AdminUser, LoginCredentials } from "../types";
import { STORAGE_KEYS } from "../constants";
import { authService } from "../services";

interface AuthContextValue {
  user: AdminUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = React.createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<AdminUser | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const router = useRouter();

  React.useEffect(() => {
    try {
      const storedUser = localStorage.getItem(STORAGE_KEYS.AUTH_USER);
      const storedToken = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
      if (storedUser && storedToken) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- restoring auth state from localStorage is only possible after mount
        setUser(JSON.parse(storedUser));
      }
    } catch {
      // Ignore malformed localStorage state
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = React.useCallback(
    async (credentials: LoginCredentials) => {
      const response = await authService.login(credentials);
      localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, response.accessToken);
      localStorage.setItem(STORAGE_KEYS.AUTH_USER, JSON.stringify(response.user));
      setUser(response.user);
    },
    []
  );

  const logout = React.useCallback(async () => {
    await authService.logout();
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.AUTH_USER);
    setUser(null);
    router.push("/login");
  }, [router]);

  const value = React.useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: !!user,
      isLoading,
      login,
      logout,
    }),
    [user, isLoading, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
