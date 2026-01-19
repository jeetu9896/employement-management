// User types
export interface User {
  username: string;
}

// Employee types
export interface Employee {
  id: number;
  fullName: string;
  gender: 'Male' | 'Female' | 'Other';
  dateOfBirth: string;
  profileImage: string | null;
  state: string;
  isActive: boolean;
}

export interface EmployeeFormData {
  fullName: string;
  gender: 'Male' | 'Female' | 'Other';
  dateOfBirth: string;
  profileImage?: string | null;
  state: string;
  isActive: boolean;
}

// Auth context types
export interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  loading: boolean;
}

// Employee context types
export interface EmployeeContextType {
  employees: Employee[];
  loading: boolean;
  error: string | null;
  stats: {
    total: number;
    active: number;
    inactive: number;
  };
  addEmployee: (employee: Omit<Employee, 'id'>) => void;
  updateEmployee: (id: number, employee: Partial<Employee>) => void;
  deleteEmployee: (id: number) => void;
  toggleEmployeeStatus: (id: number) => void;
  getEmployeeById: (id: number) => Employee | undefined;
  getFilteredEmployees: (filters: EmployeeFilters) => Employee[];
}

// Filter types
export interface EmployeeFilters {
  searchTerm: string;
  gender: string;
  status: string;
}

// Component props types
export interface EmployeeListProps {
  searchTerm: string;
  genderFilter: string;
  statusFilter: string;
  onEditEmployee: (employee: Employee) => void;
}

export interface EmployeeFormProps {
  employee?: Employee | null;
  onClose: () => void;
  onSubmit?: (employee: Employee) => void;
}

export interface SearchFilterProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  genderFilter: string;
  setGenderFilter: (gender: string) => void;
  statusFilter: string;
  setStatusFilter: (status: string) => void;
  onAddEmployee: () => void;
}

// API response types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

// Form validation types
export interface ValidationError {
  field: string;
  message: string;
}