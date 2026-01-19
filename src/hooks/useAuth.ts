import { useState, useEffect, useCallback } from 'react';
import { User } from '../types';
import { DEFAULT_CREDENTIALS, STORAGE_KEYS } from '../constants/app';
import { storage } from '../utils';

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on app start
    const checkAuth = () => {
      try {
        const storedUser = storage.get<User>(STORAGE_KEYS.USER);
        if (storedUser) {
          setUser(storedUser);
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error('Error checking authentication:', error);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = useCallback((username: string, password: string): boolean => {
    // Mock authentication - in real app, this would call an API
    if (username === DEFAULT_CREDENTIALS.USERNAME && password === DEFAULT_CREDENTIALS.PASSWORD) {
      const userData: User = { username };
      setUser(userData);
      setIsAuthenticated(true);
      storage.set(STORAGE_KEYS.USER, userData);
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setIsAuthenticated(false);
    storage.remove(STORAGE_KEYS.USER);
  }, []);

  return {
    isAuthenticated,
    user,
    loading,
    login,
    logout,
  };
};