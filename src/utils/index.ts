import { Employee, EmployeeFilters } from '../types';

/**
 * Format date to locale string
 */
export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString();
};

/**
 * Generate unique ID
 */
export const generateId = (): number => {
  return Date.now() + Math.floor(Math.random() * 1000);
};

/**
 * Filter employees based on search and filter criteria
 */
export const filterEmployees = (
  employees: Employee[],
  filters: EmployeeFilters
): Employee[] => {
  return employees.filter(employee => {
    const matchesSearch = employee.fullName
      .toLowerCase()
      .includes(filters.searchTerm.toLowerCase());

    const matchesGender = !filters.gender || employee.gender === filters.gender;

    const matchesStatus =
      !filters.status ||
      (filters.status === 'active' && employee.isActive) ||
      (filters.status === 'inactive' && !employee.isActive);

    return matchesSearch && matchesGender && matchesStatus;
  });
};

/**
 * Get employee statistics
 */
export const getEmployeeStats = (employees: Employee[]) => {
  const total = employees.length;
  const active = employees.filter(emp => emp.isActive).length;
  const inactive = total - active;

  return { total, active, inactive };
};

/**
 * Convert file to base64 string
 */
export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });
};

/**
 * Validate email format
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Debounce function for search optimization
 */
export const debounce = <T extends (...args: any[]) => void>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;

  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

/**
 * Local storage helpers with error handling
 */
export const storage = {
  get: <T>(key: string): T | null => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error(`Error reading from localStorage:`, error);
      return null;
    }
  },

  set: <T>(key: string, value: T): void => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error writing to localStorage:`, error);
    }
  },

  remove: (key: string): void => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing from localStorage:`, error);
    }
  },
};