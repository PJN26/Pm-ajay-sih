import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDashboardData } from '../store/slices/dashboardSlice';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  FolderKanban,
  Building2,
  Users,
  AlertCircle,
  CheckCircle,
} from 'lucide-react';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { data, loading } = useSelector((state) => state.dashboard);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchDashboardData());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="spinner"></div>
      </div>
    );
  }

  const projectStats = data?.projectStats || {};
  const fundStats = data?.fundStats || {};
  const componentStats = data?.componentStats || [];
  const recentProjects = data?.recentProjects || [];

  // Stats cards data
  const stats = [
    {
      name: 'Total Projects',
      value: projectStats.total_projects || 0,
      icon: FolderKanban,
      color: 'blue',
      trend: '+12%',
    },
    {
      name: 'Ongoing Projects',
      value: projectStats.ongoing_projects || 0,
      icon: TrendingUp,
      color: 'yellow',
      trend: '+8%',
    },
    {
      name: 'Completed Projects',
      value: projectStats.completed_projects || 0,
      icon: CheckCircle,
      color: 'green',
      trend: '+15%',
    },
    {
      name: 'Total Fund Sanctioned',
      value: `₹${((fundStats.total_sanctioned || 0) / 10000000).toFixed(2)}Cr`,
      icon: DollarSign,
      color: 'purple',
      trend: '+20%',
    },
  ];

  const getStatusBadge = (status) => {
    const statusColors = {
      'Draft': 'badge badge-info',
      'Submitted': 'badge badge-info',
      'Under Review': 'badge badge-warning',
      'Approved': 'badge badge-success',
      'In Progress': 'badge badge-warning',
      'Completed': 'badge badge-success',
      'Rejected': 'badge badge-danger',
    };
    return statusColors[status] || 'badge';
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">
          Overview of PM-AJAY scheme implementation and monitoring
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const colorClasses = {
            blue: 'bg-blue-50 text-blue-600',
            yellow: 'bg-yellow-50 text-yellow-600',
            green: 'bg-green-50 text-green-600',
            purple: 'bg-purple-50 text-purple-600',
          };

          return (
            <div key={stat.name} className="card">
              <div className="flex items-center justify-between">
                <div className={`p-3 rounded-lg ${colorClasses[stat.color]}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-sm font-medium text-green-600 flex items-center">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  {stat.trend}
                </span>
              </div>
              <div className="mt-4">
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-600 mt-1">{stat.name}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Component-wise Statistics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Component-wise Distribution
          </h3>
          <div className="space-y-4">
            {componentStats.map((component) => (
              <div key={component.component_code}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">
                    {component.component_name}
                  </span>
                  <span className="text-sm text-gray-600">
                    {component.project_count} Projects
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full"
                    style={{
                      width: `${Math.min((component.avg_progress || 0), 100)}%`,
                    }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Avg Progress: {parseFloat(component.avg_progress || 0).toFixed(1)}%
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Fund Utilization */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Fund Utilization Overview
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-600">Total Sanctioned</p>
                <p className="text-xl font-bold text-gray-900">
                  ₹{((fundStats.total_sanctioned || 0) / 10000000).toFixed(2)} Cr
                </p>
              </div>
              <DollarSign className="w-8 h-8 text-green-600" />
            </div>

            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-600">Total Released</p>
                <p className="text-xl font-bold text-gray-900">
                  ₹{((fundStats.total_released || 0) / 10000000).toFixed(2)} Cr
                </p>
              </div>
              <TrendingUp className="w-8 h-8 text-blue-600" />
            </div>

            <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-600">Total Utilized</p>
                <p className="text-xl font-bold text-gray-900">
                  ₹{((fundStats.total_utilized || 0) / 10000000).toFixed(2)} Cr
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Projects */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Recent Projects
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  Project Code
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  Project Name
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  Status
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  Progress
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  Created
                </th>
              </tr>
            </thead>
            <tbody>
              {recentProjects.map((project) => (
                <tr key={project.project_id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {project.project_code}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {project.project_name}
                  </td>
                  <td className="py-3 px-4">
                    <span className={getStatusBadge(project.status)}>
                      {project.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {parseFloat(project.progress_percentage || 0).toFixed(1)}%
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">
                    {new Date(project.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
