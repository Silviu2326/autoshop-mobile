import { useEffect } from 'react';
import { useAuthStore } from '../store/authStore';

export function useAuth() {
  const { user, isAuthenticated, isLoading, loadAuth, logout } = useAuthStore();

  useEffect(() => {
    loadAuth();
  }, []);

  return { user, isAuthenticated, isLoading, logout };
}