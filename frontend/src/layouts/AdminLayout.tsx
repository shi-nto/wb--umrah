import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import {
  Menu,
  X,
  LogOut,
  Users,
  Package,
  Ticket,
  Calendar,
  Hotel,
  Truck,
  UserCog,
  Bell,
  AlertCircle,
} from 'lucide-react';

export const AdminLayout: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const fullMenu = [
    { icon: Users, label: 'Pilgrims', path: '/admin/pilgrims' },
    { icon: Ticket, label: 'Reservations', path: '/admin/reservations' },
    { icon: Package, label: 'Packages', path: '/admin/packages' },
    { icon: Calendar, label: 'Events', path: '/admin/events' },
    { icon: Hotel, label: 'Hotels', path: '/admin/hotels' },
    { icon: Truck, label: 'Transport', path: '/admin/transports' },
    { icon: UserCog, label: 'Utilisateurs', path: '/admin/utilisateurs' },
    { icon: Bell, label: 'Passport', path: '/admin/passport' },
    { icon: AlertCircle, label: 'Alerts', path: '/admin/alerts' },
    { icon: UserCog, label: 'Profile', path: '/admin/profile' },
    { icon: Users, label: 'Relationship Manager', path: '/admin/relationships' },
  ];

  const agentMenu = [
    { icon: Users, label: 'Pilgrims', path: '/admin/pilgrims' },
    { icon: Ticket, label: 'Reservations', path: '/admin/reservations' },
    { icon: Package, label: 'Packages', path: '/admin/packages' },
    { icon: Calendar, label: 'Events', path: '/admin/events' },
    { icon: Bell, label: 'Passport', path: '/admin/passport' },
    { icon: AlertCircle, label: 'Alerts', path: '/admin/alerts' },
    // Hotel Management
    { icon: Hotel, label: 'Hotel Management', path: '/admin/hotels' },
    // Transport Management
    { icon: Truck, label: 'Transport Management', path: '/admin/transports' },
    { icon: UserCog, label: 'Utilisateurs', path: '/admin/utilisateurs' },
    { icon: UserCog, label: 'Profile', path: '/admin/profile' },
    { icon: Users, label: 'Relationship Manager', path: '/admin/relationships' },
  ];

  const menuItems = user?.role === 'agent' ? agentMenu : fullMenu;

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-gray-900 text-white transition-all duration-300 flex flex-col`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-gray-800 flex items-center justify-between">
          {sidebarOpen && <h1 className="text-xl font-bold">Umrah</h1>}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-800 rounded-lg transition"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Menu */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition group"
              >
                <Icon size={20} />
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-gray-800">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-sm font-bold">{user?.name.charAt(0).toUpperCase()}</span>
            </div>
            {sidebarOpen && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">{user?.name}</p>
                <p className="text-xs text-gray-400 truncate">{user?.email}</p>
              </div>
            )}
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-2 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 transition"
          >
            <LogOut size={18} />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
            <p className="text-sm text-gray-600">Welcome back, {user?.name}</p>
          </div>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition relative">
            <Bell size={24} className="text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
