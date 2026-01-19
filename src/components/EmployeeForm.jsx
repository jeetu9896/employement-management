import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useEmployeeContext } from '../contexts/EmployeeContext';
import { GENDER_OPTIONS, US_STATES } from '../constants/app';
import { fileToBase64 } from '../utils';
import { X, Upload, User } from 'lucide-react';

const EmployeeForm = ({ employee, onClose }) => {
  const { addEmployee, updateEmployee } = useEmployeeContext();
  const [previewImage, setPreviewImage] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset,
  } = useForm();

  useEffect(() => {
    if (employee) {
      // Populate form with existing employee data
      Object.keys(employee).forEach(key => {
        if (key !== 'profileImage') {
          setValue(key, employee[key]);
        }
      });
      if (employee.profileImage) {
        setPreviewImage(employee.profileImage);
      }
    }
  }, [employee, setValue]);

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      try {
        const base64 = await fileToBase64(file);
        setPreviewImage(base64);
      } catch (error) {
        console.error('Error converting file to base64:', error);
      }
    }
  };

  const onSubmit = (data) => {
    const employeeData = {
      ...data,
      profileImage: previewImage,
    };

    if (employee) {
      updateEmployee(employee.id, employeeData);
    } else {
      addEmployee(employeeData);
    }

    reset();
    setPreviewImage(null);
    onClose();
  };

  const states = US_STATES;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true">
      <div className="flex items-center justify-center min-h-screen pt-4 px-3 sm:px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 bg-white-100 bg-opacity-75 backdrop-blur-sm transition-opacity" aria-hidden="true"></div>

        <div className="inline-block align-bottom bg-gray-800 rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full sm:w-full border border-gray-700 relative z-10">
          <div className="bg-gray-800 px-4 sm:px-6 py-4 sm:py-5 pb-4 sm:pb-4">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <h3 className="text-lg sm:text-xl leading-6 font-bold text-white">
                {employee ? 'Edit Employee' : 'Add New Employee'}
              </h3>
              <button
                onClick={onClose}
                className="text-red-400 hover:text-red-300 transition-colors duration-200 p-1 hover:bg-gray-700 rounded"
              >
                <X className="h-5 w-5 sm:h-6 sm:w-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-5">
              {/* Profile Image */}
              <div>
                <label className="block text-sm sm:text-base font-semibold text-gray-300 mb-3">
                  Profile Image
                </label>
                <div className="flex items-center space-x-3 sm:space-x-4">
                  <div className="flex-shrink-0">
                    {previewImage ? (
                      <img
                        src={previewImage}
                        alt="Profile preview"
                        className="h-16 w-16 sm:h-20 sm:w-20 rounded-full object-cover border-2 border-gray-700"
                      />
                    ) : (
                      <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-gray-700 flex items-center justify-center border-2 border-gray-700">
                        <User className="h-8 w-8 sm:h-10 sm:w-10 text-gray-500" />
                      </div>
                    )}
                  </div>
                  <div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                      id="profile-image"
                    />
                    <label
                      htmlFor="profile-image"
                      className="cursor-pointer inline-flex items-center px-3 sm:px-4 py-2 sm:py-2.5 border border-gray-700 shadow-md text-xs sm:text-sm leading-4 font-semibold rounded-lg text-gray-200 bg-gray-700 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-colors duration-200"
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Choose
                    </label>
                  </div>
                </div>
              </div>

              {/* Full Name */}
              <div>
                <label htmlFor="fullName" className="block text-sm sm:text-base font-semibold text-gray-300 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="fullName"
                  {...register('fullName', { required: 'Full name is required' })}
                  className="w-full border border-gray-700 rounded-lg shadow-sm py-2 sm:py-2.5 px-3 sm:px-4 text-sm sm:text-base bg-gray-700 text-white hover:bg-gray-650 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                  placeholder="Enter full name"
                />
                {errors.fullName && (
                  <p className="mt-1.5 text-sm text-red-400">{errors.fullName.message}</p>
                )}
              </div>

              {/* Gender */}
              <div>
                <label htmlFor="gender" className="block text-sm sm:text-base font-semibold text-gray-300 mb-2">
                  Gender *
                </label>
                <select
                  id="gender"
                  {...register('gender', { required: 'Gender is required' })}
                  className="w-full border border-gray-700 bg-gray-700 text-white rounded-lg shadow-sm py-2 sm:py-2.5 px-3 sm:px-4 text-sm sm:text-base hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                >
                  <option value="">Select Gender</option>
                  {GENDER_OPTIONS.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                {errors.gender && (
                  <p className="mt-1.5 text-sm text-red-400">{errors.gender.message}</p>
                )}
              </div>

              {/* Date of Birth */}
              <div>
                <label htmlFor="dateOfBirth" className="block text-sm sm:text-base font-semibold text-gray-300 mb-2">
                  Date of Birth *
                </label>
                <input
                  type="date"
                  id="dateOfBirth"
                  {...register('dateOfBirth', { required: 'Date of birth is required' })}
                  className="w-full border border-gray-700 bg-gray-700 text-white rounded-lg shadow-sm py-2 sm:py-2.5 px-3 sm:px-4 text-sm sm:text-base hover:bg-gray-650 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                />
                {errors.dateOfBirth && (
                  <p className="mt-1.5 text-sm text-red-400">{errors.dateOfBirth.message}</p>
                )}
              </div>

              {/* State */}
              <div>
                <label htmlFor="state" className="block text-sm sm:text-base font-semibold text-gray-300 mb-2">
                  State *
                </label>
                <select
                  id="state"
                  {...register('state', { required: 'State is required' })}
                  className="w-full border border-gray-700 bg-gray-700 text-white rounded-lg shadow-sm py-2 sm:py-2.5 px-3 sm:px-4 text-sm sm:text-base hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                >
                  <option value="">Select State</option>
                  {states.map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
                {errors.state && (
                  <p className="mt-1.5 text-sm text-red-400">{errors.state.message}</p>
                )}
              </div>

              {/* Active Status */}
              <div className="flex items-center space-x-3 py-2">
                <input
                  type="checkbox"
                  id="isActive"
                  {...register('isActive')}
                  className="h-5 w-5 rounded border-gray-700 bg-gray-700 text-indigo-600 focus:ring-2 focus:ring-indigo-500"
                />
                <label htmlFor="isActive" className="text-sm sm:text-base font-medium text-gray-300">
                  Active Employee
                </label>
              </div>

              {/* Form Actions */}
              <div className="flex flex-col-reverse sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-3 pt-4 sm:pt-6">
                <button
                  type="button"
                  onClick={onClose}
                  className="bg-gray-700 hover:bg-gray-600 py-2 sm:py-2.5 px-4 sm:px-6 border border-gray-600 rounded-lg shadow-md text-sm sm:text-base font-semibold text-red-400 hover:text-red-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 py-2 sm:py-2.5 px-4 sm:px-6 border border-transparent rounded-lg shadow-md text-sm sm:text-base font-semibold text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200"
                >
                  {employee ? 'Update Employee' : 'Add Employee'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeForm;