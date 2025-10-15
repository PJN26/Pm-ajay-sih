import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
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
  Calendar,
  FileText,
  Clock,
  Award,
  MapPin,
  Activity,
  Bell,
  ArrowRight,
  Plus,
} from 'lucide-react';
import { mockProjects, mockAgencies, mockMilestones, mockNotifications } from '../utils/mockData';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { data, loading } = useSelector((state) => state.dashboard);
  const { user } = useSelector((state) => state.auth);
  const [timeRange, setTimeRange] = useState('month'); // 'week', 'month', 'year'

  useEffect(() => {
    dispatch(fetchDashboardData());
  }, [dispatch]);

  // Calculate stats from mock data
  const realtimeStats = {
    totalProjects: mockProjects.length,
    completedProjects: mockProjects.filter(p => p.status === 'Completed').length,
    inProgressProjects: mockProjects.filter(p => p.status === 'In Progress').length,
    totalAgencies: mockAgencies.length,
    activeAgencies: mockAgencies.filter(a => a.status === 'Active').length,
    totalFunds: mockProjects.reduce((sum, p) => sum + p.fund_sanctioned, 0),
    utilizedFunds: mockProjects.reduce((sum, p) => sum + p.fund_utilized, 0),
    totalBeneficiaries: mockProjects.reduce((sum, p) => sum + p.beneficiaries_reached, 0),
    avgProgress: mockProjects.reduce((sum, p) => sum + p.progress_percentage, 0) / mockProjects.length,
    upcomingMilestones: mockMilestones.filter(m => m.status === 'In Progress').length,
    overdueProjects: mockProjects.filter(p => new Date(p.end_date) < new Date() && p.status !== 'Completed').length,
  };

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

  // Enhanced stats cards data
  const stats = [
    {
      name: 'Total Projects',
      value: realtimeStats.totalProjects,
      icon: FolderKanban,
      color: 'blue',
      trend: '+12%',
      trendUp: true,
      description: `${realtimeStats.inProgressProjects} in progress`,
    },
    {
      name: 'Active Agencies',
      value: realtimeStats.activeAgencies,
      icon: Building2,
      color: 'indigo',
      trend: '+5%',
      trendUp: true,
      description: `${realtimeStats.totalAgencies} total agencies`,
    },
    {
      name: 'Completed Projects',
      value: realtimeStats.completedProjects,
      icon: CheckCircle,
      color: 'green',
      trend: '+15%',
      trendUp: true,
      description: `${((realtimeStats.completedProjects / realtimeStats.totalProjects) * 100).toFixed(1)}% completion rate`,
    },
    {
      name: 'Total Funds',
      value: `₹${(realtimeStats.totalFunds / 10000000).toFixed(0)}Cr`,
      icon: DollarSign,
      color: 'purple',
      trend: '+20%',
      trendUp: true,
      description: `₹${(realtimeStats.utilizedFunds / 10000000).toFixed(0)}Cr utilized`,
    },
    {
      name: 'Beneficiaries Reached',
      value: `${(realtimeStats.totalBeneficiaries / 1000).toFixed(0)}K`,
      icon: Users,
      color: 'pink',
      trend: '+18%',
      trendUp: true,
      description: 'Across all projects',
    },
    {
      name: 'Avg Progress',
      value: `${realtimeStats.avgProgress.toFixed(1)}%`,
      icon: Activity,
      color: 'yellow',
      trend: '+3%',
      trendUp: true,
      description: 'Overall completion',
    },
    {
      name: 'Upcoming Milestones',
      value: realtimeStats.upcomingMilestones,
      icon: Calendar,
      color: 'cyan',
      trend: '8 this week',
      trendUp: false,
      description: 'Require attention',
    },
    {
      name: 'Alerts',
      value: realtimeStats.overdueProjects,
      icon: AlertCircle,
      color: 'red',
      trend: '-2 from last week',
      trendUp: false,
      description: 'Overdue projects',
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">
            Welcome back, {user?.name || 'User'}! Here's your PM-AJAY overview.
          </p>
        </div>
        <div className="flex gap-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="year">This Year</option>
          </select>
          <Link to="/projects/new" className="btn btn-primary">
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Link>
        </div>
      </div>

      {/* Enhanced Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const colorClasses = {
            blue: 'bg-gradient-to-br from-blue-50 to-blue-100 text-blue-600',
            yellow: 'bg-gradient-to-br from-yellow-50 to-yellow-100 text-yellow-600',
            green: 'bg-gradient-to-br from-green-50 to-green-100 text-green-600',
            purple: 'bg-gradient-to-br from-purple-50 to-purple-100 text-purple-600',
            indigo: 'bg-gradient-to-br from-indigo-50 to-indigo-100 text-indigo-600',
            pink: 'bg-gradient-to-br from-pink-50 to-pink-100 text-pink-600',
            cyan: 'bg-gradient-to-br from-cyan-50 to-cyan-100 text-cyan-600',
            red: 'bg-gradient-to-br from-red-50 to-red-100 text-red-600',
          };

          return (
            <div key={stat.name} className="card hover:shadow-lg transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className={`p-3 rounded-lg ${colorClasses[stat.color]}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className={`text-xs font-medium flex items-center ${stat.trendUp ? 'text-green-600' : 'text-gray-600'}`}>
                  {stat.trendUp ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                  {stat.trend}
                </span>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm font-medium text-gray-700 mt-1">{stat.name}</p>
                <p className="text-xs text-gray-500 mt-1">{stat.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Link to="/projects/new" className="card hover:shadow-lg transition-all hover:border-primary-300 cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Plus className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">Create Project</p>
              <p className="text-xs text-gray-500">Start new initiative</p>
            </div>
          </div>
        </Link>

        <Link to="/agencies" className="card hover:shadow-lg transition-all hover:border-primary-300 cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">Manage Agencies</p>
              <p className="text-xs text-gray-500">View all agencies</p>
            </div>
          </div>
        </Link>

        <Link to="/fund-tracking" className="card hover:shadow-lg transition-all hover:border-primary-300 cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">Track Funds</p>
              <p className="text-xs text-gray-500">Monitor finances</p>
            </div>
          </div>
        </Link>

        <Link to="/analytics" className="card hover:shadow-lg transition-all hover:border-primary-300 cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Activity className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">View Analytics</p>
              <p className="text-xs text-gray-500">Detailed insights</p>
            </div>
          </div>
        </Link>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity & Projects */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recent Projects */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Recent Projects</h3>
              <Link to="/projects" className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center">
                View All
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
            <div className="space-y-3">
              {mockProjects.slice(0, 5).map((project) => (
                <Link
                  key={project._id}
                  to={`/projects/${project._id}`}
                  className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{project.project_name}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-gray-500">{project.project_code}</span>
                      <span className={`badge badge-sm ${
                        project.status === 'Completed' ? 'bg-green-100 text-green-800' :
                        project.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900">{project.progress_percentage}%</p>
                    <div className="w-20 bg-gray-200 rounded-full h-1.5 mt-1">
                      <div
                        className="bg-primary-600 h-1.5 rounded-full"
                        style={{ width: `${project.progress_percentage}%` }}
                      ></div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Component Distribution */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Component-wise Distribution</h3>
            <div className="space-y-4">
              {['PMAGY', 'GIA', 'BJRCY'].map((component) => {
                const componentProjects = mockProjects.filter(p => p.component_id.code === component);
                const avgProgress = componentProjects.length > 0
                  ? componentProjects.reduce((sum, p) => sum + p.progress_percentage, 0) / componentProjects.length
                  : 0;
                
                return (
                  <div key={component}>
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <span className="text-sm font-medium text-gray-700">{component}</span>
                        <p className="text-xs text-gray-500">
                          {componentProjects.length} projects
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-gray-900">
                        {avgProgress.toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div
                        className="bg-primary-600 h-2.5 rounded-full transition-all"
                        style={{ width: `${avgProgress}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Top Performing Agencies */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Top Performing Agencies</h3>
              <Link to="/agencies" className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center">
                View All
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
            <div className="space-y-3">
              {mockAgencies
                .sort((a, b) => b.performanceRating - a.performanceRating)
                .slice(0, 5)
                .map((agency, index) => (
                  <div key={agency._id} className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                      index === 0 ? 'bg-yellow-100 text-yellow-700' :
                      index === 1 ? 'bg-gray-200 text-gray-700' :
                      index === 2 ? 'bg-orange-100 text-orange-700' :
                      'bg-blue-50 text-blue-700'
                    }`}>
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 text-sm">{agency.name}</p>
                      <p className="text-xs text-gray-500">{agency.linkedProjects} projects</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1">
                        <Award className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm font-semibold text-gray-900">{agency.performanceRating}</span>
                      </div>
                      <p className="text-xs text-gray-500">{agency.successRate}% success</p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Fund Utilization */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Fund Utilization</h3>
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-green-700 font-medium">Sanctioned</p>
                  <DollarSign className="w-5 h-5 text-green-600" />
                </div>
                <p className="text-2xl font-bold text-green-900">
                  ₹{(realtimeStats.totalFunds / 10000000).toFixed(0)} Cr
                </p>
              </div>

              <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-blue-700 font-medium">Released</p>
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                </div>
                <p className="text-2xl font-bold text-blue-900">
                  ₹{(mockProjects.reduce((sum, p) => sum + p.fund_released, 0) / 10000000).toFixed(0)} Cr
                </p>
                <p className="text-xs text-blue-600 mt-1">
                  {((mockProjects.reduce((sum, p) => sum + p.fund_released, 0) / realtimeStats.totalFunds) * 100).toFixed(1)}% of sanctioned
                </p>
              </div>

              <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-purple-700 font-medium">Utilized</p>
                  <CheckCircle className="w-5 h-5 text-purple-600" />
                </div>
                <p className="text-2xl font-bold text-purple-900">
                  ₹{(realtimeStats.utilizedFunds / 10000000).toFixed(0)} Cr
                </p>
                <p className="text-xs text-purple-600 mt-1">
                  {((realtimeStats.utilizedFunds / realtimeStats.totalFunds) * 100).toFixed(1)}% of sanctioned
                </p>
              </div>
            </div>
          </div>

          {/* Upcoming Milestones */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Upcoming Milestones</h3>
              <Calendar className="w-5 h-5 text-gray-400" />
            </div>
            <div className="space-y-3">
              {mockMilestones
                .filter(m => m.status === 'In Progress')
                .slice(0, 5)
                .map((milestone) => (
                  <div key={milestone._id} className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm font-medium text-gray-900">{milestone.milestone_name}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Clock className="w-3 h-3 text-gray-500" />
                      <p className="text-xs text-gray-600">
                        Due: {new Date(milestone.target_date).toLocaleDateString('en-IN')}
                      </p>
                    </div>
                    <div className="mt-2">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-gray-600">Progress</span>
                        <span className="font-medium text-gray-900">{milestone.progress_percentage}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div
                          className="bg-blue-600 h-1.5 rounded-full"
                          style={{ width: `${milestone.progress_percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Recent Notifications */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Notifications</h3>
              <Bell className="w-5 h-5 text-gray-400" />
            </div>
            <div className="space-y-3">
              {mockNotifications.slice(0, 5).map((notification) => (
                <div key={notification._id} className="p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="flex items-start gap-2">
                    <div className={`w-2 h-2 rounded-full mt-1.5 ${
                      notification.priority === 'high' ? 'bg-red-500' :
                      notification.priority === 'medium' ? 'bg-yellow-500' :
                      'bg-blue-500'
                    }`}></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{notification.title}</p>
                      <p className="text-xs text-gray-600 mt-1">{notification.message}</p>
                      <p className="text-xs text-gray-400 mt-1">
                        {new Date(notification.created_at).toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>


    </div>
  );
};

export default Dashboard;
