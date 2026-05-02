import { useContext } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LayoutDashboard, FolderKanban, CheckSquare, LogOut } from 'lucide-react';

const Sidebar = () => {
  const { logout, user } = useContext(AuthContext);
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Projects', path: '/projects', icon: FolderKanban },
    { name: 'Tasks', path: '/tasks', icon: CheckSquare },
  ];

  return (
    <div className="flex flex-col w-64 h-screen px-4 py-8 bg-white border-r">
      <h2 className="text-3xl font-semibold text-gray-800 text-center">TeamTask</h2>
      <div className="flex flex-col justify-between flex-1 mt-6">
        <nav>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center px-4 py-2 mt-5 text-gray-600 transition-colors duration-300 transform rounded-md hover:bg-gray-100 hover:text-gray-700 ${
                  isActive ? 'bg-gray-100 text-gray-700 font-medium' : ''
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="mx-4 font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center px-4 -mx-2 mt-10">
          <div className="flex flex-col gap-2">
             <div className="flex items-center gap-2">
                 <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">
                    {user?.name?.charAt(0).toUpperCase()}
                 </div>
                 <div>
                    <h4 className="mx-2 font-medium text-gray-800">{user?.name}</h4>
                    <p className="mx-2 text-sm font-medium text-gray-600">{user?.role}</p>
                 </div>
             </div>
            <button
              onClick={logout}
              className="flex items-center mt-4 px-4 py-2 text-gray-600 transition-colors duration-300 transform rounded-md hover:bg-red-50 hover:text-red-500"
            >
              <LogOut className="w-5 h-5" />
              <span className="mx-4 font-medium">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Layout = () => {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 overflow-x-hidden overflow-y-auto">
        <main className="p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
