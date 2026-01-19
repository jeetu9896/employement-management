# Project Architecture Documentation

## Overview

The Employee Management Dashboard has been refactored to follow **Modern React Architecture Best Practices**. This document outlines the structure, patterns, and design decisions.

## Directory Structure

```
src/
├── components/              # Reusable UI components
│   ├── EmployeeForm.jsx    # Form for adding/editing employees
│   ├── EmployeeList.jsx    # Employee table component
│   ├── SearchFilter.jsx    # Search and filter controls
│   ├── Loading.tsx         # Loading spinner
│   └── ErrorBoundary.tsx   # Error boundary wrapper
│
├── contexts/               # React Context for global state
│   ├── AuthContext.jsx     # Authentication context
│   └── EmployeeContext.jsx # Employee data context
│
├── hooks/                  # Custom React hooks
│   ├── useAuth.ts          # Authentication logic
│   ├── useEmployees.ts     # Employee data management
│   └── useLocalStorage.ts  # LocalStorage abstraction
│
├── layouts/                # Page layout components
│   └── DashboardLayout.tsx # Main dashboard layout wrapper
│
├── pages/                  # Page components
│   ├── Login.jsx           # Login page
│   └── Dashboard.jsx       # Main dashboard page
│
├── constants/              # Application constants
│   └── app.ts              # Routes, storage keys, defaults
│
├── types/                  # TypeScript type definitions
│   └── index.ts            # All type interfaces
│
├── utils/                  # Utility functions
│   └── index.ts            # Helper functions
│
├── App.jsx                 # Root component (not in use)
├── main.jsx                # Application entry point with routing
└── index.css               # Global styles
```

## Architecture Patterns

### 1. **Custom Hooks Pattern**

Custom hooks encapsulate reusable logic and state management:

- **`useAuth`**: Handles user authentication and session management
- **`useEmployees`**: Manages employee CRUD operations and filtering
- **`useLocalStorage`**: Abstraction layer for localStorage operations

**Benefits:**
- Separates logic from UI components
- Promotes code reuse
- Easier testing and maintenance
- Follows React best practices

### 2. **Context API Pattern**

Global state management using React Context:

```jsx
// Creating context
const AuthContext = createContext(undefined);

// Provider component
export const AuthProvider = ({ children }) => {
  const auth = useAuth();
  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
};

// Custom hook for consuming context
export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
};
```

**Benefits:**
- Avoids prop drilling
- Cleaner component hierarchy
- Centralized state management

### 3. **Layout Pattern**

`DashboardLayout` component wraps pages with consistent header and navigation:

```jsx
<DashboardLayout title="Employee Management" actions={<LogoutButton />}>
  {/* Page content */}
</DashboardLayout>
```

**Benefits:**
- Reduces boilerplate
- Ensures consistent UI
- Simplifies page components

### 4. **Error Boundary Pattern**

React Error Boundary catches component errors:

```jsx
<ErrorBoundary>
  <App />
</ErrorBoundary>
```

**Benefits:**
- Prevents white screen of death
- User-friendly error messages
- Graceful error recovery

### 5. **Constants & Types Pattern**

Centralized configuration and type definitions:

**Constants** (`src/constants/app.ts`):
```typescript
export const STORAGE_KEYS = {
  USER: 'user',
  EMPLOYEES: 'employees',
};

export const DEFAULT_CREDENTIALS = {
  USERNAME: 'admin',
  PASSWORD: 'password',
};
```

**Types** (`src/types/index.ts`):
```typescript
export interface Employee {
  id: number;
  fullName: string;
  gender: 'Male' | 'Female' | 'Other';
  dateOfBirth: string;
  profileImage: string | null;
  state: string;
  isActive: boolean;
}
```

**Benefits:**
- Single source of truth
- Type safety
- Reduced magic strings
- Easy maintenance

## Data Flow

```
┌─────────────────────────────────────┐
│   User Interaction (React Event)    │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│  Component Handler (onClick, etc)   │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│  Custom Hook (useEmployees, etc)    │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│  Utility Function (storage, filter) │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│  LocalStorage / State Update        │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│  Context Update / Rerender          │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│  UI Component Update                │
└─────────────────────────────────────┘
```

## Key Features

### 1. **Separation of Concerns**

- **Components**: UI rendering only
- **Hooks**: Business logic and state
- **Utils**: Pure functions for data manipulation
- **Constants**: Configuration and defaults

### 2. **Reusability**

- Custom hooks can be used in multiple components
- Utility functions are pure and testable
- Components accept props for flexibility

### 3. **Maintainability**

- Clear folder structure
- Named exports for easy debugging
- Type definitions for safety
- Descriptive function names

### 4. **Performance Optimization**

- `useMemo` for expensive computations
- `useCallback` for stable function references
- Debounced search to prevent excessive re-renders

### 5. **Error Handling**

- Error Boundary for uncaught errors
- Try-catch in async operations
- User-friendly error messages

## State Management Flow

### Authentication State
```
useAuth Hook
  ↓
AuthContext Provider
  ↓
useAuthContext Hook
  ↓
Protected Route / Login Component
```

### Employee Data State
```
useEmployees Hook (manages data + localStorage sync)
  ↓
EmployeeContext Provider
  ↓
useEmployeeContext Hook
  ↓
Dashboard / Employee List / Employee Form
```

## Utility Functions

### `filterEmployees(employees, filters)`
Combines search and filter criteria for efficient filtering.

### `getEmployeeStats(employees)`
Calculates total, active, and inactive employee counts.

### `fileToBase64(file)`
Converts file to base64 string for image storage.

### `debounce(func, wait)`
Delays function execution to optimize search performance.

### `storage` object
Abstraction for localStorage with error handling:
```javascript
storage.get(key)    // Get and parse
storage.set(key, value)    // Set and stringify
storage.remove(key) // Remove
```

## Constants

### Storage Keys
```javascript
STORAGE_KEYS.USER
STORAGE_KEYS.EMPLOYEES
```

### Routes
```javascript
ROUTES.LOGIN = '/login'
ROUTES.DASHBOARD = '/dashboard'
ROUTES.HOME = '/'
```

### Options
```javascript
GENDER_OPTIONS
US_STATES
EMPLOYEE_STATUS
DEFAULT_CREDENTIALS
```

## Type Safety

All major types are defined in `src/types/index.ts`:

- **Data Models**: `User`, `Employee`, `EmployeeFormData`
- **Context Types**: `AuthContextType`, `EmployeeContextType`
- **Component Props**: `EmployeeListProps`, `EmployeeFormProps`, etc.
- **API Types**: `ApiResponse`, `ValidationError`

## Component Responsibility Matrix

| Component | Responsibility | Props | State |
|-----------|-----------------|-------|-------|
| `EmployeeForm` | Render form & handle validation | `employee`, `onClose` | Local form state |
| `EmployeeList` | Display employee table | `employees`, `onEditEmployee` | `deleteConfirm` |
| `SearchFilter` | Render filters | `searchTerm`, filters, `onAddEmployee` | None |
| `DashboardLayout` | Wrapper layout | `children`, `title`, `actions` | None |
| `Loading` | Spinner component | `size`, `text` | None |
| `ErrorBoundary` | Error catching | `children` | `hasError`, `error` |

## Best Practices Implemented

✅ **Single Responsibility Principle**: Each file has one job
✅ **DRY (Don't Repeat Yourself)**: Reusable hooks and utils
✅ **Composition**: Build complex UIs from simple components
✅ **Type Safety**: Full TypeScript support
✅ **Error Handling**: Error boundaries and try-catch blocks
✅ **Performance**: Memoization and debouncing
✅ **Accessibility**: ARIA labels and semantic HTML
✅ **Clean Code**: Meaningful names and organization
✅ **Constants**: Centralized configuration
✅ **Testing Ready**: Pure functions and isolated logic

## Future Scalability

This architecture supports:
- Easy addition of new features
- Integration with real API backend
- Unit and integration testing
- State persistence layer
- Redux integration if needed
- Code splitting and lazy loading

## Conclusion

This modern architecture provides:
- **Scalability**: Easy to add new features
- **Maintainability**: Clear structure and separation
- **Testability**: Pure functions and isolated logic
- **Performance**: Optimized rendering and operations
- **Developer Experience**: Type safety and clear patterns