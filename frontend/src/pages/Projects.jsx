import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Filter,
  Download,
  Plus,
  Grid3x3,
  List,
  Calendar,
  DollarSign,
  Users,
  TrendingUp,
  MapPin,
  Building2,
  Eye,
  ChevronDown,
  X,
} from 'lucide-react';
import { mockProjects, mockAgencies } from '../utils/mockData';

const Projects = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [filters, setFilters] = useState({
    status: '',
    component: '',
    state: '',
    agency: '',
  });
  const [sortBy, setSortBy] = useState('updated_at'); // 'updated_at', 'project_name', 'progress_percentage', 'fund_sanctioned'
  const [showFilters, setShowFilters] = useState(false);

  // Get unique values for filters
  const filterOptions = useMemo(() => {
    return {
      statuses: [...new Set(mockProjects.map(p => p.status))],
      components: [...new Set(mockProjects.map(p => p.component_id.name))],
      states: [...new Set(mockProjects.map(p => p.state))],
      agencies: mockAgencies.map(a => ({ id: a._id, name: a.name })),
    };
  }, []);

  // Filter and sort projects
  const filteredProjects = useMemo(() => {
    let filtered = mockProjects.filter(project => {
      const matchesSearch =
        searchTerm === '' ||
        project.project_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.project_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.state.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.district.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = !filters.status || project.status === filters.status;
      const matchesComponent = !filters.component || project.component_id.name === filters.component;
      const matchesState = !filters.state || project.state === filters.state;
      const matchesAgency = !filters.agency || project.implementing_agency_id === filters.agency;

      return matchesSearch && matchesStatus && matchesComponent && matchesState && matchesAgency;
    });

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'project_name':
          return a.project_name.localeCompare(b.project_name);
        case 'progress_percentage':
          return b.progress_percentage - a.progress_percentage;
        case 'fund_sanctioned':
          return b.fund_sanctioned - a.fund_sanctioned;
        case 'updated_at':
        default:
          return new Date(b.updated_at) - new Date(a.updated_at);
      }
    });

    return filtered;
  }, [mockProjects, searchTerm, filters, sortBy]);

  // Calculate statistics
  const stats = useMemo(() => {
    return {
      total: filteredProjects.length,
      completed: filteredProjects.filter(p => p.status === 'Completed').length,
      inProgress: filteredProjects.filter(p => p.status === 'In Progress').length,
      totalFunds: filteredProjects.reduce((sum, p) => sum + p.fund_sanctioned, 0),
      totalBeneficiaries: filteredProjects.reduce((sum, p) => sum + p.beneficiaries_target, 0),
      avgProgress: filteredProjects.length > 0
        ? filteredProjects.reduce((sum, p) => sum + p.progress_percentage, 0) / filteredProjects.length
        : 0,
    };
  }, [filteredProjects]);

  const getStatusBadge = (status) => {
    const badges = {
      'Completed': 'bg-green-100 text-green-800',
      'In Progress': 'bg-blue-100 text-blue-800',
      'Under Review': 'bg-yellow-100 text-yellow-800',
      'Draft': 'bg-gray-100 text-gray-800',
    };
    return badges[status] || 'bg-gray-100 text-gray-800';
  };

  const clearFilters = () => {
    setFilters({
      status: '',
      component: '',
      state: '',
      agency: '',
    });
    setSearchTerm('');
  };

  const activeFilterCount = Object.values(filters).filter(v => v !== '').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Projects</h1>
          <p className="text-gray-600 mt-2">Monitor and manage all PM-AJAY projects</p>
        </div>
        <div className="flex gap-3">
          <button className="btn btn-outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </button>
          <button className="btn btn-primary">
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <div className="card bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-blue-600 font-medium">Total Projects</span>
            <Grid3x3 className="w-5 h-5 text-blue-600 opacity-50" />
          </div>
          <p className="text-2xl font-bold text-blue-900">{stats.total}</p>
        </div>

        <div className="card bg-gradient-to-br from-green-50 to-green-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-green-600 font-medium">Completed</span>
            <TrendingUp className="w-5 h-5 text-green-600 opacity-50" />
          </div>
          <p className="text-2xl font-bold text-green-900">{stats.completed}</p>
        </div>

        <div className="card bg-gradient-to-br from-yellow-50 to-yellow-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-yellow-600 font-medium">In Progress</span>
            <Calendar className="w-5 h-5 text-yellow-600 opacity-50" />
          </div>
          <p className="text-2xl font-bold text-yellow-900">{stats.inProgress}</p>
        </div>

        <div className="card bg-gradient-to-br from-purple-50 to-purple-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-purple-600 font-medium">Total Funds</span>
            <DollarSign className="w-5 h-5 text-purple-600 opacity-50" />
          </div>
          <p className="text-2xl font-bold text-purple-900">
            ₹{(stats.totalFunds / 10000000).toFixed(0)}Cr
          </p>
        </div>

        <div className="card bg-gradient-to-br from-pink-50 to-pink-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-pink-600 font-medium">Beneficiaries</span>
            <Users className="w-5 h-5 text-pink-600 opacity-50" />
          </div>
          <p className="text-2xl font-bold text-pink-900">
            {(stats.totalBeneficiaries / 1000).toFixed(0)}K
          </p>
        </div>

        <div className="card bg-gradient-to-br from-indigo-50 to-indigo-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-indigo-600 font-medium">Avg Progress</span>
            <TrendingUp className="w-5 h-5 text-indigo-600 opacity-50" />
          </div>
          <p className="text-2xl font-bold text-indigo-900">{stats.avgProgress.toFixed(0)}%</p>
        </div>
      </div>

      {/* Search, Filters, and View Controls */}
      <div className="card">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, code, location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          {/* Filter Button */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`btn ${showFilters ? 'btn-primary' : 'btn-outline'} relative`}
          >
            <Filter className="w-4 h-4 mr-2" />
            Filters
            {activeFilterCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="updated_at">Recently Updated</option>
            <option value="project_name">Name (A-Z)</option>
            <option value="progress_percentage">Progress (High to Low)</option>
            <option value="fund_sanctioned">Funds (High to Low)</option>
          </select>

          {/* View Mode Toggle */}
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`btn ${viewMode === 'grid' ? 'btn-primary' : 'btn-outline'}`}
            >
              <Grid3x3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`btn ${viewMode === 'list' ? 'btn-primary' : 'btn-outline'}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select
                  value={filters.status}
                  onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">All Statuses</option>
                  {filterOptions.statuses.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Component</label>
                <select
                  value={filters.component}
                  onChange={(e) => setFilters({ ...filters, component: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">All Components</option>
                  {filterOptions.components.map(component => (
                    <option key={component} value={component}>{component}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                <select
                  value={filters.state}
                  onChange={(e) => setFilters({ ...filters, state: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">All States</option>
                  {filterOptions.states.map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Agency</label>
                <select
                  value={filters.agency}
                  onChange={(e) => setFilters({ ...filters, agency: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">All Agencies</option>
                  {filterOptions.agencies.map(agency => (
                    <option key={agency.id} value={agency.id}>{agency.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {activeFilterCount > 0 && (
              <div className="mt-4 flex items-center justify-between">
                <p className="text-sm text-gray-600">
                  {activeFilterCount} filter{activeFilterCount > 1 ? 's' : ''} applied
                </p>
                <button onClick={clearFilters} className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Projects Grid/List */}
      {filteredProjects.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-500">No projects found matching your criteria.</p>
          <button onClick={clearFilters} className="mt-4 text-primary-600 hover:text-primary-700 font-medium">
            Clear Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <Link
              key={project._id}
              to={`/projects/${project._id}`}
              className="card hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
            >
              {/* Project Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">
                    {project.project_name}
                  </h3>
                  <p className="text-sm text-gray-500">{project.project_code}</p>
                </div>
                <span className={`badge ${getStatusBadge(project.status)} ml-2`}>
                  {project.status}
                </span>
              </div>

              {/* Component Badge */}
              <div className="mb-3">
                <span className="badge bg-primary-50 text-primary-700">
                  {project.component_id.name}
                </span>
              </div>

              {/* Location */}
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                <MapPin className="w-4 h-4" />
                <span>{project.district}, {project.state}</span>
              </div>

              {/* Progress Bar */}
              <div className="mb-3">
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-gray-600">Progress</span>
                  <span className="font-medium text-gray-900">{project.progress_percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full transition-all"
                    style={{ width: `${project.progress_percentage}%` }}
                  ></div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-gray-200">
                <div>
                  <p className="text-xs text-gray-500">Sanctioned</p>
                  <p className="text-sm font-semibold text-gray-900">
                    ₹{(project.fund_sanctioned / 10000000).toFixed(1)}Cr
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Utilized</p>
                  <p className="text-sm font-semibold text-green-600">
                    ₹{(project.fund_utilized / 10000000).toFixed(1)}Cr
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Beneficiaries</p>
                  <p className="text-sm font-semibold text-blue-600">
                    {(project.beneficiaries_reached / 1000).toFixed(1)}K
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Project
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Component
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Location
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Progress
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Funds
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredProjects.map((project) => (
                  <tr key={project._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-gray-900">{project.project_name}</p>
                        <p className="text-sm text-gray-500">{project.project_code}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="badge bg-primary-50 text-primary-700">
                        {project.component_id.name}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <MapPin className="w-3 h-3" />
                        <span>{project.district}, {project.state}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`badge ${getStatusBadge(project.status)}`}>
                        {project.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[100px]">
                          <div
                            className="bg-primary-600 h-2 rounded-full"
                            style={{ width: `${project.progress_percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-gray-900 min-w-[40px]">
                          {project.progress_percentage}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          ₹{(project.fund_sanctioned / 10000000).toFixed(2)}Cr
                        </p>
                        <p className="text-xs text-gray-500">
                          {((project.fund_utilized / project.fund_sanctioned) * 100).toFixed(0)}% utilized
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <Link
                        to={`/projects/${project._id}`}
                        className="inline-flex items-center text-primary-600 hover:text-primary-700"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Results Count */}
      <div className="text-center text-sm text-gray-600">
        Showing {filteredProjects.length} of {mockProjects.length} projects
      </div>
    </div>
  );
};

export default Projects;
