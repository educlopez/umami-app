import { useEffect, useState } from "react";
import { storage } from "@/src/lib/storage";
import { api } from "@/src/lib/api";
import { useQueryClient } from "@tanstack/react-query";

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const queryClient = useQueryClient();

  useEffect(() => {
    checkAuth();
  }, []);

  async function checkAuth() {
    const token = await storage.getToken();
    setIsAuthenticated(!!token);
    setIsLoading(false);
  }

  async function login(token: string): Promise<boolean> {
    setIsLoading(true);
    const isValid = await api.validateToken(token);
    if (isValid) {
      await storage.setToken(token);
      setIsAuthenticated(true);
    }
    setIsLoading(false);
    return isValid;
  }

  async function logout() {
    await storage.removeToken();
    queryClient.clear();
    setIsAuthenticated(false);
  }

  return { isAuthenticated, isLoading, login, logout };
}
