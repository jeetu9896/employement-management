import { useState, useEffect, useCallback, useMemo } from 'react';
import { Employee, EmployeeFilters } from '../types';
import { STORAGE_KEYS } from '../constants/app';
import { storage, filterEmployees, getEmployeeStats, generateId } from '../utils';

const MOCK_EMPLOYEES: Employee[] = [
  {
    id: 1,
    fullName: 'John Doe',
    gender: 'Male',
    dateOfBirth: '1990-01-15',
    profileImage: null,
    state: 'California',
    isActive: true,
  },
  {
    id: 2,
    fullName: 'Jane Smith',
    gender: 'Female',
    dateOfBirth: '1985-05-20',
    profileImage: null,
    state: 'New York',
    isActive: false,
  },
];

export const useEmployees = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load employees from storage on mount
  useEffect(() => {
    const loadEmployees = () => {
      try {
        setLoading(true);
        const storedEmployees = storage.get<Employee[]>(STORAGE_KEYS.EMPLOYEES);

        if (storedEmployees && storedEmployees.length > 0) {
          setEmployees(storedEmployees);
        } else {
          // Initialize with mock data
          setEmployees(MOCK_EMPLOYEES);
          storage.set(STORAGE_KEYS.EMPLOYEES, MOCK_EMPLOYEES);
        }
      } catch (err) {
        setError('Failed to load employees');
        console.error('Error loading employees:', err);
      } finally {
        setLoading(false);
      }
    };

    loadEmployees();
  }, []);

  // Save to storage whenever employees change
  useEffect(() => {
    if (!loading && employees.length >= 0) {
      storage.set(STORAGE_KEYS.EMPLOYEES, employees);
    }
  }, [employees, loading]);

  const addEmployee = useCallback((employeeData: Omit<Employee, 'id'>) => {
    try {
      const newEmployee: Employee = {
        ...employeeData,
        id: generateId(),
      };

      setEmployees(prev => [...prev, newEmployee]);
      setError(null);
    } catch (err) {
      setError('Failed to add employee');
      console.error('Error adding employee:', err);
    }
  }, []);

  const updateEmployee = useCallback((id: number, updates: Partial<Employee>) => {
    try {
      setEmployees(prev =>
        prev.map(employee =>
          employee.id === id ? { ...employee, ...updates } : employee
        )
      );
      setError(null);
    } catch (err) {
      setError('Failed to update employee');
      console.error('Error updating employee:', err);
    }
  }, []);

  const deleteEmployee = useCallback((id: number) => {
    try {
      setEmployees(prev => prev.filter(employee => employee.id !== id));
      setError(null);
    } catch (err) {
      setError('Failed to delete employee');
      console.error('Error deleting employee:', err);
    }
  }, []);

  const toggleEmployeeStatus = useCallback((id: number) => {
    try {
      setEmployees(prev =>
        prev.map(employee =>
          employee.id === id
            ? { ...employee, isActive: !employee.isActive }
            : employee
        )
      );
      setError(null);
    } catch (err) {
      setError('Failed to toggle employee status');
      console.error('Error toggling employee status:', err);
    }
  }, []);

  const getEmployeeById = useCallback((id: number) => {
    return employees.find(employee => employee.id === id);
  }, [employees]);

  // Memoized filtered employees
  const getFilteredEmployees = useCallback((filters: EmployeeFilters) => {
    return filterEmployees(employees, filters);
  }, [employees]);

  // Memoized statistics
  const stats = useMemo(() => getEmployeeStats(employees), [employees]);

  return {
    employees,
    loading,
    error,
    stats,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    toggleEmployeeStatus,
    getEmployeeById,
    getFilteredEmployees,
  };
};