import { ReactNode } from 'react';
import { useAuth } from '../hooks/useAuth';
import Loading from '../components/Loading';

interface DashboardLayoutProps {
  children: ReactNode;
  title?: string;
  actions?: ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  title = 'Employee Management',
  actions
}) => {
  const { logout, loading } = useAuth();

  if (loading) {
    return <Loading size="lg" text="Loading dashboard..." />;
  }

  return (
    <div className="h-screen bg-gray-900 grid grid-rows-[auto_1fr]">
      {/* Header */}
      <header className="bg-gradient-to-r from-gray-950 via-gray-900 to-gray-800 shadow-lg border-b border-gray-700 sticky top-0 z-50">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4 sm:py-6 flex-wrap sm:flex-nowrap gap-4">
            <div className="w-full sm:w-auto">
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white truncate">{title}</h1>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4 w-full sm:w-auto justify-end">
              {actions}
              <button
                onClick={logout}
                className="bg-red-600 hover:bg-red-700 text-red-100 hover:text-red-50 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-gray-900 shadow-md hover:shadow-lg"
                aria-label="Logout"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full py-4 sm:py-6 lg:py-8 px-4 sm:px-6 lg:px-8 overflow-auto">
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;