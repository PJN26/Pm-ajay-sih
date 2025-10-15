import { useMemo } from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  FolderKanban,
  Building2,
  Users,
  CheckCircle,
  Award,
  MapPin,
  Calendar,
} from 'lucide-react';
import ProjectMap from '../components/ProjectMap';
import { mockAgencies, statePerformanceData } from '../utils/mockData';

const EnhancedDashboard = () => {
  // Mock data for charts
  const componentData = [
    { name: 'PMAGY', projects: 85, completed: 68, ongoing: 17, color: '#3b82f6' },
    { name: 'GIA', projects: 92, completed: 74, ongoing: 18, color: '#8b5cf6' },
    { name: 'BJRCY', projects: 67, completed: 52, ongoing: 15, color: '#f59e0b' },
  ];

  const fundUtilizationTrend = [
    { month: 'Apr', sanctioned: 120, released: 95, utilized: 78 },
    { month: 'May', sanctioned: 145, released: 118, utilized: 95 },
    { month: 'Jun', sanctioned: 178, released: 152, utilized: 128 },
    { month: 'Jul', sanctioned: 198, released: 175, utilized: 152 },
    { month: 'Aug', sanctioned: 225, released: 198, utilized: 175 },
    { month: 'Sep', sanctioned: 248, released: 225, utilized: 198 },
    { month: 'Oct', sanctioned: 275, released: 248, utilized: 218 },
  ];

  const stateWiseData = statePerformanceData.slice(0, 6);

  const agencyPerformance = mockAgencies
    .sort((a, b) => b.performance_rating - a.performance_rating)
    .slice(0, 5)
    .map(a => ({
      name: a.name.length > 25 ? a.name.substring(0, 25) + '...' : a.name,
      rating: a.performance_rating,
      projects: a.linked_projects,
      success: a.success_rate,
    }));

  const projectStatusData = [
    { name: 'Completed', value: 194, color: '#10b981' },
    { name: 'In Progress', value: 50, color: '#f59e0b' },
    { name: 'Under Review', value: 28, color: '#3b82f6' },
    { name: 'Draft', value: 12, color: '#6b7280' },
  ];

  const stats = [
    {
      name: 'Total Projects',
      value: '284',
      change: '+12.5%',
      trend: 'up',
      icon: FolderKanban,
      color: 'blue',
      bgGradient: 'from-blue-500 to-blue-600',
    },
    {
      name: 'Active Agencies',
      value: '22',
      change: '+8.2%',
      trend: 'up',
      icon: Building2,
      color: 'purple',
      bgGradient: 'from-purple-500 to-purple-600',
    },
    {
      name: 'Funds Released',
      value: '₹248 Cr',
      change: '+15.8%',
      trend: 'up',
      icon: DollarSign,
      color: 'green',
      bgGradient: 'from-green-500 to-green-600',
    },
    {
      name: 'Completion Rate',
      value: '68.3%',
      change: '+5.4%',
      trend: 'up',
      icon: CheckCircle,
      color: 'yellow',
      bgGradient: 'from-yellow-500 to-yellow-600',
    },
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
          <p className="font-semibold text-gray-900 mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: ₹{entry.value} Cr
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-600 mt-1">
            Comprehensive overview of PM-AJAY scheme implementation
          </p>
        </div>
        <div className="flex items-center gap-3">
          <select className="input">
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>Last 3 Months</option>
            <option>Last 6 Months</option>
            <option>This Year</option>
          </select>
          <button className="btn btn-primary">
            <Calendar className="w-4 h-4 mr-2" />
            Custom Range
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="relative overflow-hidden rounded-xl bg-white shadow-lg">
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgGradient} opacity-10`}></div>
              <div className="relative p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.bgGradient} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className={`flex items-center gap-1 text-sm font-semibold ${
                    stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.trend === 'up' ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    {stat.change}
                  </span>
                </div>
                <div>
                  <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
                  <p className="text-sm text-gray-600">{stat.name}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Fund Utilization Trend */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Fund Utilization Trend (₹ Crores)
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={fundUtilizationTrend}>
              <defs>
                <linearGradient id="colorSanctioned" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorReleased" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorUtilized" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Area 
                type="monotone" 
                dataKey="sanctioned" 
                stroke="#3b82f6" 
                fillOpacity={1} 
                fill="url(#colorSanctioned)" 
                name="Sanctioned"
              />
              <Area 
                type="monotone" 
                dataKey="released" 
                stroke="#10b981" 
                fillOpacity={1} 
                fill="url(#colorReleased)" 
                name="Released"
              />
              <Area 
                type="monotone" 
                dataKey="utilized" 
                stroke="#8b5cf6" 
                fillOpacity={1} 
                fill="url(#colorUtilized)" 
                name="Utilized"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Project Status Distribution */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Project Status Distribution
          </h3>
          <div className="flex items-center justify-between">
            <ResponsiveContainer width="60%" height={300}>
              <PieChart>
                <Pie
                  data={projectStatusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {projectStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-3">
              {projectStatusData.map((item) => (
                <div key={item.name} className="flex items-center gap-3">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{item.name}</p>
                    <p className="text-xs text-gray-500">{item.value} projects</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Component-wise Performance */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Component-wise Project Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={componentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Legend />
              <Bar dataKey="completed" fill="#10b981" name="Completed" radius={[8, 8, 0, 0]} />
              <Bar dataKey="ongoing" fill="#f59e0b" name="Ongoing" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* State-wise Performance */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Top Performing States
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stateWiseData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" stroke="#6b7280" />
              <YAxis dataKey="state" type="category" width={120} stroke="#6b7280" />
              <Tooltip />
              <Legend />
              <Bar dataKey="completion_rate" fill="#3b82f6" name="Completion %" radius={[0, 8, 8, 0]} />
              <Bar dataKey="fund_utilization" fill="#8b5cf6" name="Fund Utilization %" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Performing Agencies */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Award className="w-5 h-5 text-yellow-500" />
            Top Performing Agencies
          </h3>
          <button className="btn btn-sm btn-outline">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Rank</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Agency Name</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Projects</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Success Rate</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Rating</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Performance</th>
              </tr>
            </thead>
            <tbody>
              {agencyPerformance.map((agency, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                      index === 0 ? 'bg-yellow-100 text-yellow-700' :
                      index === 1 ? 'bg-gray-100 text-gray-700' :
                      index === 2 ? 'bg-orange-100 text-orange-700' :
                      'bg-blue-50 text-blue-700'
                    }`}>
                      {index + 1}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <p className="font-medium text-gray-900">{agency.name}</p>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="badge bg-blue-100 text-blue-800">{agency.projects}</span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="font-medium text-green-600">{agency.success}%</span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <span className="font-bold text-gray-900">{agency.rating}</span>
                      <span className="text-yellow-500">★</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full"
                        style={{ width: `${(agency.rating / 5) * 100}%` }}
                      ></div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Geographical Distribution Map */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-red-500" />
            Geographical Distribution of Agencies
          </h3>
          <div className="flex gap-2">
            <button className="btn btn-sm btn-outline">Agencies</button>
            <button className="btn btn-sm btn-outline">Projects</button>
            <button className="btn btn-sm btn-primary">Both</button>
          </div>
        </div>
        <ProjectMap agencies={mockAgencies} projects={[]} height="500px" />
        <div className="flex items-center justify-center gap-8 mt-4 pt-4 border-t">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-blue-500"></div>
            <span className="text-sm text-gray-600">Implementing</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-purple-500"></div>
            <span className="text-sm text-gray-600">Executing</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-indigo-500"></div>
            <span className="text-sm text-gray-600">Technical Support</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <h3 className="font-semibold text-blue-900 mb-2">Generate Report</h3>
          <p className="text-sm text-blue-700 mb-4">
            Export comprehensive analytics report
          </p>
          <button className="btn btn-primary w-full">Download PDF</button>
        </div>

        <div className="card bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <h3 className="font-semibold text-green-900 mb-2">Data Validation</h3>
          <p className="text-sm text-green-700 mb-4">
            Check for missing or inconsistent data
          </p>
          <button className="btn bg-green-600 hover:bg-green-700 text-white w-full">
            Run Validation
          </button>
        </div>

        <div className="card bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <h3 className="font-semibold text-purple-900 mb-2">PFMS Sync</h3>
          <p className="text-sm text-purple-700 mb-4">
            Synchronize fund data with PFMS
          </p>
          <button className="btn bg-purple-600 hover:bg-purple-700 text-white w-full">
            Sync Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default EnhancedDashboard;
