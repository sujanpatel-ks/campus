import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Calendar, 
  CheckCircle, 
  CreditCard, 
  DollarSign, 
  Users, 
  LogOut, 
  Menu, 
  X,
  Bell,
  Search,
  GraduationCap
} from 'lucide-react';
import { UserRole } from '../types';
import { NAVIGATION_LINKS, APP_NAME } from '../constants';

interface LayoutProps {
  onLogout: () => void;
  userRole: UserRole;
}

const IconMap: Record<string, React.FC<any>> = {
  LayoutDashboard,
  Calendar,
  CheckCircle,
  CreditCard,
  DollarSign,
  Users,
  Clock: Calendar // Fallback
};

export const Layout: React.FC<LayoutProps> = ({ onLogout, userRole }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const links = NAVIGATION_LINKS[userRole] || [];

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Mobile Sidebar Backdrop */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-20 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`
          fixed inset-y-0 left-0 z-30 w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out
          lg:relative lg:translate-x-0
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="flex items-center justify-between h-16 px-6 border-b border-slate-800 bg-slate-950">
          <div className="flex items-center space-x-2 font-bold text-xl tracking-tight">
            <GraduationCap className="w-6 h-6 text-blue-500" />
            <span>{APP_NAME}</span>
          </div>
          <button onClick={toggleSidebar} className="lg:hidden text-slate-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="px-4 py-6">
          <div className="mb-6 px-2">
            <p className="text-xs uppercase text-slate-500 font-semibold tracking-wider mb-2">Menu</p>
            <nav className="space-y-1">
              {links.map((link) => {
                const Icon = IconMap[link.icon] || LayoutDashboard;
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsSidebarOpen(false)}
                    className={`
                      flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors
                      ${isActive 
                        ? 'bg-blue-600 text-white shadow-md' 
                        : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
                    `}
                  >
                    <Icon className="w-5 h-5 mr-3" />
                    {link.name}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full p-4 border-t border-slate-800 bg-slate-950">
          <button
            onClick={onLogout}
            className="flex items-center w-full px-4 py-2 text-sm font-medium text-red-400 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <LogOut className="w-5 h-5 mr-3" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Navbar */}
        <header className="bg-white border-b border-gray-200 shadow-sm z-10">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
            <button
              onClick={toggleSidebar}
              className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
            >
              <Menu className="w-6 h-6" />
            </button>

            <div className="flex-1 flex justify-between items-center ml-4 lg:ml-0">
              <div className="flex-1 max-w-lg lg:ml-6">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-gray-50 placeholder-gray-500 focus:outline-none focus:bg-white focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition duration-150 ease-in-out"
                    placeholder="Search events, students, or resources..."
                  />
                </div>
              </div>

              <div className="flex items-center space-x-4 ml-4">
                <button className="p-2 rounded-full text-gray-400 hover:text-blue-500 hover:bg-blue-50 transition-colors relative">
                  <Bell className="w-6 h-6" />
                  <span className="absolute top-2 right-2 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
                </button>
                <div className="flex items-center space-x-3 border-l border-gray-200 pl-4">
                  <div className="hidden md:block text-right">
                    <p className="text-sm font-medium text-gray-700">John Doe</p>
                    <p className="text-xs text-gray-500 capitalize">{userRole.toLowerCase()}</p>
                  </div>
                  <img
                    className="h-8 w-8 rounded-full bg-gray-300 object-cover border-2 border-white shadow-sm"
                    src="https://picsum.photos/100/100"
                    alt="Profile"
                  />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-slate-50 p-4 sm:p-6 lg:p-8 scroll-smooth">
          <Outlet />
        </main>
      </div>
    </div>
  );
};