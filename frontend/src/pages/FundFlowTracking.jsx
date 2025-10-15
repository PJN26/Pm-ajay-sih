import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Search,
  Filter,
  Download,
  CheckCircle,
  Clock,
  AlertCircle,
  XCircle,
  ArrowRight,
  ArrowLeft,
  Calendar,
  FileText,
  Eye,
  Plus,
  RefreshCw,
} from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { mockFundFlows, mockProjects } from '../utils/mockData';

const FundFlowTracking = () => {
  const [timeRange, setTimeRange] = useState('month'); // 'week', 'month', 'quarter', 'year'
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState(''); // '', 'Release', 'Utilization'
  const [filterStatus, setFilterStatus] = useState(''); // '', 'Completed', 'Pending', 'Approved'

  // Calculate statistics
  const stats = useMemo(() => {
    const totalSanctioned = mockProjects.reduce((sum, p) => sum + p.fund_sanctioned, 0);
    const totalReleased = mockProjects.reduce((sum, p) => sum + p.fund_released, 0);
    const totalUtilized = mockProjects.reduce((sum, p) => sum + p.fund_utilized, 0);
    const pendingRelease = totalSanctioned - totalReleased;
    const pendingUtilization = totalReleased - totalUtilized;

    const releasePercentage = (totalReleased / totalSanctioned) * 100;
    const utilizationPercentage = (totalUtilized / totalSanctioned) * 100;

    const pfmsIntegrated = mockFundFlows.filter(f => f.pfms_status === 'Verified').length;
    const pfmsTotal = mockFundFlows.length;

    return {
      totalSanctioned,
      totalReleased,
      totalUtilized,
      pendingRelease,
      pendingUtilization,
      releasePercentage,
      utilizationPercentage,
      pfmsIntegrated,
      pfmsTotal,
      pfmsPercentage: (pfmsIntegrated / pfmsTotal) * 100,
    };
  }, []);

  // Filter fund flows
  const filteredFundFlows = useMemo(() => {
    return mockFundFlows.filter(flow => {
      const matchesSearch = 
        searchTerm === '' ||
        flow.transaction_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        flow.source.toLowerCase().includes(searchTerm.toLowerCase()) ||
        flow.destination.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesType = !filterType || flow.flow_type === filterType;
      const matchesStatus = !filterStatus || flow.status === filterStatus;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [searchTerm, filterType, filterStatus]);

  // Monthly trend data
  const monthlyTrendData = useMemo(() => {
    const months = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'];
    return months.map((month, index) => {
      const baseRelease = 30 + index * 5;
      const baseUtilization = 25 + index * 4;
      return {
        month,
        sanctioned: 50,
        released: baseRelease + Math.random() * 5,
        utilized: baseUtilization + Math.random() * 5,
      };
    });
  }, []);

  // Fund flow by component
  const componentData = useMemo(() => {
    return ['PMAGY', 'GIA', 'BJRCY'].map(component => {
      const projects = mockProjects.filter(p => p.component_id.code === component);
      const sanctioned = projects.reduce((sum, p) => sum + p.fund_sanctioned, 0);
      const released = projects.reduce((sum, p) => sum + p.fund_released, 0);
      const utilized = projects.reduce((sum, p) => sum + p.fund_utilized, 0);
      
      return {
        component,
        sanctioned: sanctioned / 10000000,
        released: released / 10000000,
        utilized: utilized / 10000000,
      };
    });
  }, []);

  // Status distribution
  const statusDistribution = useMemo(() => {
    const completed = mockFundFlows.filter(f => f.status === 'Completed').length;
    const pending = mockFundFlows.filter(f => f.status === 'Pending').length;
    const approved = mockFundFlows.filter(f => f.status === 'Approved').length;
    
    return [
      { name: 'Completed', value: completed, color: '#10B981' },
      { name: 'Approved', value: approved, color: '#3B82F6' },
      { name: 'Pending', value: pending, color: '#F59E0B' },
    ];
  }, []);

  const getStatusBadge = (status) => {
    const badges = {
      'Completed': 'bg-green-100 text-green-800',
      'Pending': 'bg-yellow-100 text-yellow-800',
      'Approved': 'bg-blue-100 text-blue-800',
      'Rejected': 'bg-red-100 text-red-800',
    };
    return badges[status] || 'bg-gray-100 text-gray-800';
  };

  const getPFMSBadge = (status) => {
    const badges = {
      'Verified': 'bg-green-100 text-green-800',
      'Pending': 'bg-yellow-100 text-yellow-800',
      'Submitted': 'bg-blue-100 text-blue-800',
      'Failed': 'bg-red-100 text-red-800',
    };
    return badges[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Fund Flow Tracking</h1>
          <p className="text-gray-600 mt-2">Monitor fund releases, utilization, and PFMS integration</p>
        </div>
        <div className="flex gap-3">
          <button className="btn btn-outline">
            <RefreshCw className="w-4 h-4 mr-2" />
            Sync PFMS
          </button>
          <button className="btn btn-outline">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </button>
          <button className="btn btn-primary">
            <Plus className="w-4 h-4 mr-2" />
            New Transaction
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="card bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-blue-600 font-medium">Total Sanctioned</span>
            <DollarSign className="w-5 h-5 text-blue-600 opacity-50" />
          </div>
          <p className="text-2xl font-bold text-blue-900">
            ₹{(stats.totalSanctioned / 10000000).toFixed(0)}Cr
          </p>
          <p className="text-xs text-blue-600 mt-1">100% of allocation</p>
        </div>

        <div className="card bg-gradient-to-br from-green-50 to-green-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-green-600 font-medium">Total Released</span>
            <TrendingUp className="w-5 h-5 text-green-600 opacity-50" />
          </div>
          <p className="text-2xl font-bold text-green-900">
            ₹{(stats.totalReleased / 10000000).toFixed(0)}Cr
          </p>
          <p className="text-xs text-green-600 mt-1">{stats.releasePercentage.toFixed(1)}% released</p>
        </div>

        <div className="card bg-gradient-to-br from-purple-50 to-purple-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-purple-600 font-medium">Total Utilized</span>
            <CheckCircle className="w-5 h-5 text-purple-600 opacity-50" />
          </div>
          <p className="text-2xl font-bold text-purple-900">
            ₹{(stats.totalUtilized / 10000000).toFixed(0)}Cr
          </p>
          <p className="text-xs text-purple-600 mt-1">{stats.utilizationPercentage.toFixed(1)}% utilized</p>
        </div>

        <div className="card bg-gradient-to-br from-yellow-50 to-yellow-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-yellow-600 font-medium">Pending Release</span>
            <Clock className="w-5 h-5 text-yellow-600 opacity-50" />
          </div>
          <p className="text-2xl font-bold text-yellow-900">
            ₹{(stats.pendingRelease / 10000000).toFixed(0)}Cr
          </p>
          <p className="text-xs text-yellow-600 mt-1">
            {((stats.pendingRelease / stats.totalSanctioned) * 100).toFixed(1)}% pending
          </p>
        </div>

        <div className="card bg-gradient-to-br from-indigo-50 to-indigo-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-indigo-600 font-medium">PFMS Integration</span>
            <FileText className="w-5 h-5 text-indigo-600 opacity-50" />
          </div>
          <p className="text-2xl font-bold text-indigo-900">
            {stats.pfmsIntegrated}/{stats.pfmsTotal}
          </p>
          <p className="text-xs text-indigo-600 mt-1">{stats.pfmsPercentage.toFixed(0)}% verified</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Trend */}
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Fund Flow Trend</h3>
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-3 py-1 text-sm border border-gray-300 rounded-lg"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyTrendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis label={{ value: 'Amount (Cr)', angle: -90, position: 'insideLeft' }} />
              <Tooltip formatter={(value) => `₹${value.toFixed(2)} Cr`} />
              <Legend />
              <Area type="monotone" dataKey="sanctioned" stackId="1" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} name="Sanctioned" />
              <Area type="monotone" dataKey="released" stackId="2" stroke="#10B981" fill="#10B981" fillOpacity={0.6} name="Released" />
              <Area type="monotone" dataKey="utilized" stackId="3" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.8} name="Utilized" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Status Distribution */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Transaction Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {statusDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {statusDistribution.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-sm text-gray-700">{item.name}</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Component-wise Breakdown */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Component-wise Fund Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={componentData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="component" />
            <YAxis label={{ value: 'Amount (Cr)', angle: -90, position: 'insideLeft' }} />
            <Tooltip formatter={(value) => `₹${value.toFixed(2)} Cr`} />
            <Legend />
            <Bar dataKey="sanctioned" fill="#3B82F6" name="Sanctioned" />
            <Bar dataKey="released" fill="#10B981" name="Released" />
            <Bar dataKey="utilized" fill="#8B5CF6" name="Utilized" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Search and Filters */}
      <div className="card">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by transaction ID, source, or destination..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value="">All Types</option>
            <option value="Release">Release</option>
            <option value="Utilization">Utilization</option>
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value="">All Status</option>
            <option value="Completed">Completed</option>
            <option value="Approved">Approved</option>
            <option value="Pending">Pending</option>
          </select>
        </div>
      </div>

      {/* Transaction List */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Transactions</h3>
        <div className="space-y-4">
          {filteredFundFlows.map((flow) => {
            const project = mockProjects.find(p => p._id === flow.project_id);
            
            return (
              <div key={flow._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`badge ${
                        flow.flow_type === 'Release' ? 'bg-green-100 text-green-800' : 'bg-purple-100 text-purple-800'
                      }`}>
                        {flow.flow_type}
                      </span>
                      <span className={`badge ${getStatusBadge(flow.status)}`}>
                        {flow.status}
                      </span>
                      {flow.pfms_status && (
                        <span className={`badge ${getPFMSBadge(flow.pfms_status)}`}>
                          PFMS: {flow.pfms_status}
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-3">
                      <div>
                        <p className="text-xs text-gray-500">Amount</p>
                        <p className="text-lg font-bold text-gray-900">
                          ₹{(flow.amount / 10000000).toFixed(2)} Cr
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Transaction ID</p>
                        <p className="text-sm font-medium text-gray-900">{flow.transaction_id}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Date</p>
                        <p className="text-sm font-medium text-gray-900">
                          {new Date(flow.transaction_date).toLocaleDateString('en-IN')}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Project</p>
                        <p className="text-sm font-medium text-gray-900">{project?.project_code || 'N/A'}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-gray-500">From:</span>
                        <span className="font-medium text-gray-900">{flow.source}</span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-gray-400" />
                      <div className="flex items-center gap-2">
                        <span className="text-gray-500">To:</span>
                        <span className="font-medium text-gray-900">{flow.destination}</span>
                      </div>
                    </div>

                    {flow.remarks && (
                      <p className="text-sm text-gray-600 mt-3 p-2 bg-gray-50 rounded">
                        {flow.remarks}
                      </p>
                    )}

                    <div className="flex items-center gap-4 text-xs text-gray-500 mt-3">
                      {flow.released_by && <span>Released by: {flow.released_by}</span>}
                      {flow.approved_by && <span>Approved by: {flow.approved_by}</span>}
                    </div>
                  </div>

                  <div className="ml-4">
                    <Link
                      to={`/projects/${flow.project_id}`}
                      className="btn btn-sm btn-outline"
                    >
                      <Eye className="w-3 h-3 mr-1" />
                      View Project
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Approval Workflow Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Pending Approvals</h3>
          <div className="space-y-3">
            {mockFundFlows
              .filter(f => f.status === 'Pending')
              .slice(0, 3)
              .map(flow => (
                <div key={flow._id} className="p-3 bg-yellow-50 rounded-lg">
                  <p className="text-sm font-medium text-gray-900">{flow.transaction_id}</p>
                  <p className="text-xs text-gray-600 mt-1">
                    ₹{(flow.amount / 10000000).toFixed(2)} Cr - {flow.flow_type}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Pending since: {new Date(flow.transaction_date).toLocaleDateString('en-IN')}
                  </p>
                </div>
              ))}
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">PFMS Status</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div>
                <p className="text-sm text-green-700 font-medium">Verified</p>
                <p className="text-xs text-green-600">Successfully synced</p>
              </div>
              <p className="text-2xl font-bold text-green-900">{stats.pfmsIntegrated}</p>
            </div>
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <div>
                <p className="text-sm text-yellow-700 font-medium">Pending</p>
                <p className="text-xs text-yellow-600">Awaiting verification</p>
              </div>
              <p className="text-2xl font-bold text-yellow-900">
                {mockFundFlows.filter(f => f.pfms_status === 'Pending').length}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-2">
            <button className="w-full btn btn-outline text-left justify-start">
              <Plus className="w-4 h-4 mr-2" />
              Record New Transaction
            </button>
            <button className="w-full btn btn-outline text-left justify-start">
              <RefreshCw className="w-4 h-4 mr-2" />
              Sync with PFMS
            </button>
            <button className="w-full btn btn-outline text-left justify-start">
              <Download className="w-4 h-4 mr-2" />
              Generate Report
            </button>
            <button className="w-full btn btn-outline text-left justify-start">
              <FileText className="w-4 h-4 mr-2" />
              View Audit Trail
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FundFlowTracking;
