import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  LayoutDashboard,
  Building2,
  FolderKanban,
  DollarSign,
  MessageSquare,
  Users,
  FileText,
  User,
  BarChart3,
  TrendingUp,
  Link2,
  ClipboardCheck,
} from 'lucide-react';

const Sidebar = () => {
  const { user } = useSelector((state) => state.auth);

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, roles: ['all'] },
    { name: 'Analytics', href: '/analytics', icon: BarChart3, roles: ['all'] },
    { name: 'Agency Portal', href: '/agency-portal', icon: ClipboardCheck, roles: ['Agency User'] },
    { name: 'Agencies', href: '/agencies', icon: Building2, roles: ['all'], exclude: ['Agency User'] },
    { name: 'Projects', href: '/projects', icon: FolderKanban, roles: ['all'] },
    { name: 'Agency Relations', href: '/agency-relationships', icon: Link2, roles: ['all'], exclude: ['Agency User'] },
    { name: 'Fund Tracking', href: '/fund-tracking', icon: TrendingUp, roles: ['all'], exclude: ['Agency User'] },
    { name: 'Fund Flow', href: '/fund-flow', icon: DollarSign, roles: ['all'], exclude: ['Agency User'] },
    { name: 'Communication', href: '/communication', icon: MessageSquare, roles: ['all'] },
    { name: 'Users', href: '/users', icon: Users, roles: ['Central Administrator'] },
    { name: 'Audit Logs', href: '/audit-logs', icon: FileText, roles: ['Central Administrator', 'Auditor'] },
  ];

  const filteredNavigation = navigation.filter(
    (item) => {
      const hasRole = item.roles.includes('all') || item.roles.includes(user?.role);
      const isExcluded = item.exclude?.includes(user?.role);
      return hasRole && !isExcluded;
    }
  );

  return (
    <div className="w-64 bg-white shadow-lg flex flex-col">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-gov-orange via-gov-white to-gov-green rounded"></div>
          <div>
            <h1 className="text-lg font-bold text-gray-900">PM-AJAY</h1>
            <p className="text-xs text-gray-500">CONNECT</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {filteredNavigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-primary-50 text-primary-700'
                  : 'text-gray-700 hover:bg-gray-100'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t">
        <NavLink
          to="/profile"
          className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <User className="w-5 h-5 text-gray-700" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">{user?.full_name}</p>
            <p className="text-xs text-gray-500 truncate">{user?.role}</p>
          </div>
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
