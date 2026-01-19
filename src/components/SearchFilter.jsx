import { useState, useEffect, useMemo } from 'react';
import { Search, Plus } from 'lucide-react';
import { debounce } from '../utils';

const SearchFilter = ({
  searchTerm,
  setSearchTerm,
  genderFilter,
  setGenderFilter,
  statusFilter,
  setStatusFilter,
  onAddEmployee
}) => {
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);

  // Debounced search to avoid too many re-renders
  const debouncedSetSearchTerm = useMemo(
    () => debounce(setSearchTerm, 300),
    [setSearchTerm]
  );

  useEffect(() => {
    setLocalSearchTerm(searchTerm);
  }, [searchTerm]);

  const handleSearchChange = (value) => {
    setLocalSearchTerm(value);
    debouncedSetSearchTerm(value);
  };
  return (
    <div className="bg-gray-800 px-3 sm:px-4 py-4 sm:py-5 shadow-lg rounded-lg mb-6 border border-gray-700">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-3 sm:space-y-4 lg:space-y-0 lg:space-x-4">
        {/* Search */}
        <div className="flex-1 w-full sm:max-w-md">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 sm:py-3 border border-gray-700 rounded-lg leading-5 bg-gray-700 hover:bg-gray-650 text-white text-sm sm:text-base placeholder-gray-400 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
              placeholder="Search employees by name..."
              value={localSearchTerm}
              onChange={(e) => handleSearchChange(e.target.value)}
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 lg:space-x-4 w-full sm:w-auto">
          <select
            value={genderFilter}
            onChange={(e) => setGenderFilter(e.target.value)}
            className="block w-full sm:w-auto px-3 py-2 sm:py-3 border border-gray-700 rounded-lg shadow-sm bg-gray-700 text-white text-sm sm:text-base hover:bg-gray-650 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
          >
            <option value="">All Genders</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="block w-full sm:w-auto px-3 py-2 sm:py-3 border border-gray-700 rounded-lg shadow-sm bg-gray-700 text-white text-sm sm:text-base hover:bg-gray-650 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>

          <button
            onClick={onAddEmployee}
            className="inline-flex items-center justify-center px-3 sm:px-4 py-2 sm:py-3 border border-transparent text-xs sm:text-sm font-semibold rounded-lg text-white bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-800 shadow-md hover:shadow-lg transition-all duration-200 w-full sm:w-auto"
          >
            <Plus className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
            Add Employee
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchFilter;