import { useState } from 'react';
import { useEmployeeContext } from '../contexts/EmployeeContext';
import { formatDate } from '../utils';
import { Printer, Edit, Trash2, ToggleLeft, ToggleRight } from 'lucide-react';

const EmployeeList = ({ employees, onEditEmployee }) => {
  const { deleteEmployee, toggleEmployeeStatus } = useEmployeeContext();
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const handleDelete = (id) => {
    if (deleteConfirm === id) {
      deleteEmployee(id);
      setDeleteConfirm(null);
    } else {
      setDeleteConfirm(id);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  if (employees.length === 0) {
    return (
      <div className="bg-gray-800 shadow-lg overflow-hidden rounded-lg border border-gray-700">
        <div className="text-center py-12 px-4">
          <p className="text-gray-400 text-sm sm:text-base">No employees found matching your criteria.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 shadow-lg overflow-hidden rounded-lg border border-gray-700">
      <div className="px-4 sm:px-6 py-4 sm:py-5 flex flex-col sm:flex-row justify-between items-start sm:items-center no-print border-b border-gray-700 gap-3">
        <h3 className="text-lg sm:text-xl leading-6 font-bold text-white">
          Employees ({employees.length})
        </h3>
        <button
          onClick={handlePrint}
          className="inline-flex items-center px-3 sm:px-4 py-2 sm:py-2.5 border border-gray-700 shadow-md text-xs sm:text-sm leading-4 font-semibold rounded-lg text-gray-200 bg-gray-700 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-colors duration-200"
          aria-label="Print employee list"
        >
          <Printer className="h-4 w-4 mr-2" />
          Print
        </button>
      </div>

      <div className="print-header no-print">
        <h1>Employee Management System</h1>
        <p>Employee List - Generated on {new Date().toLocaleDateString()}</p>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-700">
          <thead className="bg-gray-700">
            <tr>
              <th scope="col" className="px-3 sm:px-6 py-3 text-left text-xs sm:text-xs font-bold text-gray-300 uppercase tracking-wider">
                ID
              </th>
              <th scope="col" className="px-3 sm:px-6 py-3 text-left text-xs sm:text-xs font-bold text-gray-300 uppercase tracking-wider">
                Profile
              </th>
              <th scope="col" className="px-3 sm:px-6 py-3 text-left text-xs sm:text-xs font-bold text-gray-300 uppercase tracking-wider">
                Full Name
              </th>
              <th scope="col" className="px-3 sm:px-6 py-3 text-left text-xs sm:text-xs font-bold text-gray-300 uppercase tracking-wider">
                Gender
              </th>
              <th scope="col" className="px-3 sm:px-6 py-3 text-left text-xs sm:text-xs font-bold text-gray-300 uppercase tracking-wider">
                DOB
              </th>
              <th scope="col" className="px-3 sm:px-6 py-3 text-left text-xs sm:text-xs font-bold text-gray-300 uppercase tracking-wider">
                State
              </th>
              <th scope="col" className="px-3 sm:px-6 py-3 text-left text-xs sm:text-xs font-bold text-gray-300 uppercase tracking-wider">
                Status
              </th>
              <th scope="col" className="px-3 sm:px-6 py-3 text-left text-xs sm:text-xs font-bold text-gray-300 uppercase tracking-wider no-print">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-gray-800 divide-y divide-gray-700">
            {employees.map((employee) => (
              <tr key={employee.id} className="hover:bg-gray-700 transition-colors duration-200">
                <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm font-medium text-white">
                  {employee.id}
                </td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-8 w-8 sm:h-10 sm:w-10">
                      {employee.profileImage ? (
                        <img
                          className="h-8 w-8 sm:h-10 sm:w-10 rounded-full object-cover border border-gray-700"
                          src={employee.profileImage}
                          alt={employee.fullName}
                        />
                      ) : (
                        <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-gray-700 flex items-center justify-center border border-gray-700">
                          <span className="text-gray-400 font-bold text-xs sm:text-sm">
                            {employee.fullName.charAt(0).toUpperCase()}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm font-medium text-gray-100">
                  {employee.fullName}
                </td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-400">
                  {employee.gender}
                </td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-400">
                  {formatDate(employee.dateOfBirth)}
                </td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-400">
                  {employee.state}
                </td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                  <button
                    onClick={() => toggleEmployeeStatus(employee.id)}
                    className={`inline-flex items-center px-2 sm:px-2.5 py-1 rounded-full text-xs font-semibold transition-colors duration-200 ${
                      employee.isActive
                        ? 'bg-green-900 text-green-200'
                        : 'bg-red-900 text-red-200'
                    }`}
                    aria-label={`Toggle ${employee.fullName} status to ${employee.isActive ? 'inactive' : 'active'}`}
                  >
                    {employee.isActive ? (
                      <>
                        <ToggleRight className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                        <span className="hidden sm:inline">Active</span>
                        <span className="sm:hidden">On</span>
                      </>
                    ) : (
                      <>
                        <ToggleLeft className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                        <span className="hidden sm:inline">Inactive</span>
                        <span className="sm:hidden">Off</span>
                      </>
                    )}
                  </button>
                </td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm font-medium no-print">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => onEditEmployee(employee)}
                      className="text-indigo-400 hover:text-indigo-300 transition-colors duration-200 p-1 hover:bg-gray-700 rounded"
                      aria-label={`Edit ${employee.fullName}`}
                      title="Edit"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(employee.id)}
                      className={`transition-colors duration-200 p-1 rounded ${
                        deleteConfirm === employee.id
                          ? 'text-red-400 hover:text-red-300 bg-red-900 bg-opacity-30'
                          : 'text-gray-400 hover:text-gray-300 hover:bg-gray-700'
                      }`}
                      aria-label={
                        deleteConfirm === employee.id
                          ? `Confirm delete ${employee.fullName}`
                          : `Delete ${employee.fullName}`
                      }
                      title={deleteConfirm === employee.id ? 'Click again to confirm' : 'Delete'}
                    >
                      {deleteConfirm === employee.id ? '✓' : <Trash2 className="h-4 w-4" />}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeeList;