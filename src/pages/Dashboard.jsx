import { useState, useMemo } from 'react';
import { useAuthContext } from '../contexts/AuthContext';
import { useEmployeeContext } from '../contexts/EmployeeContext';
import DashboardLayout from '../layouts/DashboardLayout';
import EmployeeList from '../components/EmployeeList';
import EmployeeForm from '../components/EmployeeForm';
import SearchFilter from '../components/SearchFilter';
import Loading from '../components/Loading';

const Dashboard = () => {
  const { logout } = useAuthContext();
  const {
    employees,
    loading,
    error,
    stats,
    getFilteredEmployees
  } = useEmployeeContext();

  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [filters, setFilters] = useState({
    searchTerm: '',
    gender: '',
    status: '',
  });

  // Memoized filtered employees
  const filteredEmployees = useMemo(() =>
    getFilteredEmployees(filters),
    [getFilteredEmployees, filters]
  );

  const handleAddEmployee = () => {
    setEditingEmployee(null);
    setShowForm(true);
  };

  const handleEditEmployee = (employee) => {
    setEditingEmployee(employee);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingEmployee(null);
  };

  const handleLogout = () => {
    logout();
  };

  if (loading) {
    return <Loading size="lg" text="Loading employees..." />;
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="bg-red-900 bg-opacity-20 border border-red-700 rounded-md p-4">
          <div className="flex">
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-400">
                Error loading employees
              </h3>
              <div className="mt-2 text-sm text-red-300">
                {error}
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout
      title="Employee Management Dashboard"
    >
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
        {/* Total Employees Card */}
        <div className="bg-gray-800 overflow-hidden shadow-lg rounded-lg border border-gray-700 hover:border-gray-600 hover:shadow-xl transition-all duration-200">
          <div className="p-4 sm:p-5 lg:p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-md">
                  <span className="text-white font-bold text-base sm:text-lg">T</span>
                </div>
              </div>
              <div className="ml-4 sm:ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-xs sm:text-sm font-semibold text-gray-400 truncate uppercase tracking-wide">
                    Total Employees
                  </dt>
                  <dd className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mt-1">
                    {stats.total}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        {/* Active Employees Card */}
        <div className="bg-gray-800 overflow-hidden shadow-lg rounded-lg border border-gray-700 hover:border-gray-600 hover:shadow-xl transition-all duration-200">
          <div className="p-4 sm:p-5 lg:p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center shadow-md">
                  <span className="text-white font-bold text-base sm:text-lg">A</span>
                </div>
              </div>
              <div className="ml-4 sm:ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-xs sm:text-sm font-semibold text-gray-400 truncate uppercase tracking-wide">
                    Active Employees
                  </dt>
                  <dd className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mt-1">
                    {stats.active}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        {/* Inactive Employees Card */}
        <div className="bg-gray-800 overflow-hidden shadow-lg rounded-lg border border-gray-700 hover:border-gray-600 hover:shadow-xl transition-all duration-200">
          <div className="p-4 sm:p-5 lg:p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center shadow-md">
                  <span className="text-white font-bold text-base sm:text-lg">I</span>
                </div>
              </div>
              <div className="ml-4 sm:ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-xs sm:text-sm font-semibold text-gray-400 truncate uppercase tracking-wide">
                    Inactive Employees
                  </dt>
                  <dd className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mt-1">
                    {stats.inactive}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Stats Card */}
        <div className="bg-gray-800 overflow-hidden shadow-lg rounded-lg border border-gray-700 hover:border-gray-600 hover:shadow-xl transition-all duration-200">
          <div className="p-4 sm:p-5 lg:p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center shadow-md">
                  <span className="text-white font-bold text-base sm:text-lg">%</span>
                </div>
              </div>
              <div className="ml-4 sm:ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-xs sm:text-sm font-semibold text-gray-400 truncate uppercase tracking-wide">
                    Active Rate
                  </dt>
                  <dd className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mt-1">
                    {stats.total > 0 ? Math.round((stats.active / stats.total) * 100) : 0}%
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <SearchFilter
        searchTerm={filters.searchTerm}
        setSearchTerm={(term) => setFilters(prev => ({ ...prev, searchTerm: term }))}
        genderFilter={filters.gender}
        setGenderFilter={(gender) => setFilters(prev => ({ ...prev, gender }))}
        statusFilter={filters.status}
        setStatusFilter={(status) => setFilters(prev => ({ ...prev, status }))}
        onAddEmployee={handleAddEmployee}
      />

      {/* Employee List */}
      <EmployeeList
        employees={filteredEmployees}
        onEditEmployee={handleEditEmployee}
      />

      {/* Employee Form Modal */}
      {showForm && (
        <EmployeeForm
          employee={editingEmployee}
          onClose={handleCloseForm}
        />
      )}
    </DashboardLayout>
  );
};

export default Dashboard;