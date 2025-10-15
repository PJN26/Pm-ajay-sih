import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  Search,
  Filter,
  Download,
  Upload,
  Plus,
  MapPin,
  Phone,
  Mail,
  Calendar,
  TrendingUp,
  CheckCircle,
  XCircle,
  AlertCircle,
  Eye,
  Edit,
  MoreVertical,
} from 'lucide-react';
import { mockAgencies } from '../utils/mockData';

const Agencies = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterState, setFilterState] = useState('All');
  const [sortBy, setSortBy] = useState('name');

  // Get unique states
  const states = useMemo(() => {
    const stateSet = new Set(mockAgencies.map(a => a.state));
    return ['All', ...Array.from(stateSet).sort()];
  }, []);

  // Filter and sort agencies
  const filteredAgencies = useMemo(() => {
    let filtered = mockAgencies.filter(agency => {
      const matchesSearch = agency.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           agency.agency_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           agency.registration_number.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType === 'All' || agency.type === filterType;
      const matchesStatus = filterStatus === 'All' || agency.status === filterStatus;
      const matchesState = filterState === 'All' || agency.state === filterState;
      
      return matchesSearch && matchesType && matchesStatus && matchesState;
    });

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'rating':
          return b.performance_rating - a.performance_rating;
        case 'projects':
          return b.linked_projects - a.linked_projects;
        case 'date':
          return new Date(b.onboarding_date) - new Date(a.onboarding_date);
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchTerm, filterType, filterStatus, filterState, sortBy]);

  // Statistics
  const stats = useMemo(() => {
    const total = mockAgencies.length;
    const active = mockAgencies.filter(a => a.status === 'Active').length;
    const implementing = mockAgencies.filter(a => a.type === 'Implementing').length;
    const executing = mockAgencies.filter(a => a.type === 'Executing').length;
    const totalProjects = mockAgencies.reduce((sum, a) => sum + a.linked_projects, 0);
    const avgRating = (mockAgencies.reduce((sum, a) => sum + a.performance_rating, 0) / total).toFixed(1);

    return { total, active, implementing, executing, totalProjects, avgRating };
  }, []);

  const getStatusBadge = (status) => {
    const badges = {
      'Active': 'bg-green-100 text-green-800',
      'Inactive': 'bg-gray-100 text-gray-800',
      'Under Review': 'bg-yellow-100 text-yellow-800',
      'Blacklisted': 'bg-red-100 text-red-800',
    };
    return badges[status] || 'bg-gray-100 text-gray-800';
  };

  const getTypeBadge = (type) => {
    const badges = {
      'Implementing': 'bg-blue-100 text-blue-800',
      'Executing': 'bg-purple-100 text-purple-800',
      'Technical Support': 'bg-indigo-100 text-indigo-800',
    };
    return badges[type] || 'bg-gray-100 text-gray-800';
  };

  const handleExport = () => {
    // Export to CSV logic
    const csvContent = [
      ['Agency Code', 'Name', 'Type', 'Status', 'State', 'Projects', 'Rating'].join(','),
      ...filteredAgencies.map(a => 
        [a.agency_code, a.name, a.type, a.status, a.state, a.linked_projects, a.performance_rating].join(',')
      )
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'agencies_export.csv';
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Agency Repository</h1>
          <p className="text-gray-600 mt-1">
            Central directory of all implementing, executing, and support agencies
          </p>
        </div>
        <div className="flex gap-3">
          <button className="btn btn-outline" onClick={handleExport}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </button>
          <button className="btn btn-outline">
            <Upload className="w-4 h-4 mr-2" />
            Bulk Upload
          </button>
          <button className="btn btn-primary">
            <Plus className="w-4 h-4 mr-2" />
            Add Agency
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <div className="card bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-600 font-medium">Total Agencies</p>
              <p className="text-3xl font-bold text-blue-900 mt-1">{stats.total}</p>
            </div>
            <Building2 className="w-10 h-10 text-blue-600 opacity-50" />
          </div>
        </div>

        <div className="card bg-gradient-to-br from-green-50 to-green-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-600 font-medium">Active</p>
              <p className="text-3xl font-bold text-green-900 mt-1">{stats.active}</p>
            </div>
            <CheckCircle className="w-10 h-10 text-green-600 opacity-50" />
          </div>
        </div>

        <div className="card bg-gradient-to-br from-purple-50 to-purple-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-purple-600 font-medium">Implementing</p>
              <p className="text-3xl font-bold text-purple-900 mt-1">{stats.implementing}</p>
            </div>
            <Building2 className="w-10 h-10 text-purple-600 opacity-50" />
          </div>
        </div>

        <div className="card bg-gradient-to-br from-indigo-50 to-indigo-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-indigo-600 font-medium">Executing</p>
              <p className="text-3xl font-bold text-indigo-900 mt-1">{stats.executing}</p>
            </div>
            <Building2 className="w-10 h-10 text-indigo-600 opacity-50" />
          </div>
        </div>

        <div className="card bg-gradient-to-br from-yellow-50 to-yellow-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-yellow-600 font-medium">Total Projects</p>
              <p className="text-3xl font-bold text-yellow-900 mt-1">{stats.totalProjects}</p>
            </div>
            <TrendingUp className="w-10 h-10 text-yellow-600 opacity-50" />
          </div>
        </div>

        <div className="card bg-gradient-to-br from-pink-50 to-pink-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-pink-600 font-medium">Avg Rating</p>
              <p className="text-3xl font-bold text-pink-900 mt-1">{stats.avgRating}</p>
            </div>
            <TrendingUp className="w-10 h-10 text-pink-600 opacity-50" />
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="card">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {/* Search */}
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, code, or registration..."
                className="input pl-10 w-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Type Filter */}
          <div>
            <select
              className="input w-full"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="All">All Types</option>
              <option value="Implementing">Implementing</option>
              <option value="Executing">Executing</option>
              <option value="Technical Support">Technical Support</option>
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <select
              className="input w-full"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Under Review">Under Review</option>
              <option value="Blacklisted">Blacklisted</option>
            </select>
          </div>

          {/* State Filter */}
          <div>
            <select
              className="input w-full"
              value={filterState}
              onChange={(e) => setFilterState(e.target.value)}
            >
              {states.map(state => (
                <option key={state} value={state}>{state}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Sort Options */}
        <div className="flex items-center gap-4 mt-4 pt-4 border-t">
          <span className="text-sm text-gray-600 font-medium">Sort by:</span>
          <div className="flex gap-2">
            <button
              className={`btn btn-sm ${sortBy === 'name' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setSortBy('name')}
            >
              Name
            </button>
            <button
              className={`btn btn-sm ${sortBy === 'rating' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setSortBy('rating')}
            >
              Rating
            </button>
            <button
              className={`btn btn-sm ${sortBy === 'projects' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setSortBy('projects')}
            >
              Projects
            </button>
            <button
              className={`btn btn-sm ${sortBy === 'date' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setSortBy('date')}
            >
              Date Added
            </button>
          </div>
          <span className="text-sm text-gray-500 ml-auto">
            Showing {filteredAgencies.length} of {mockAgencies.length} agencies
          </span>
        </div>
      </div>

      {/* Agency Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAgencies.map((agency) => (
          <div key={agency._id} className="card hover:shadow-lg transition-shadow">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm leading-tight">
                    {agency.name}
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">{agency.agency_code}</p>
                </div>
              </div>
              <button className="p-1 hover:bg-gray-100 rounded">
                <MoreVertical className="w-4 h-4 text-gray-400" />
              </button>
            </div>

            {/* Badges */}
            <div className="flex gap-2 mb-4">
              <span className={`badge badge-sm ${getTypeBadge(agency.type)}`}>
                {agency.type}
              </span>
              <span className={`badge badge-sm ${getStatusBadge(agency.status)}`}>
                {agency.status}
              </span>
            </div>

            {/* Details */}
            <div className="space-y-2 mb-4 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{agency.district}, {agency.state}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Phone className="w-4 h-4" />
                <span>{agency.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Mail className="w-4 h-4" />
                <span className="truncate">{agency.email}</span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-2 mb-4 pt-4 border-t">
              <div className="text-center">
                <p className="text-lg font-bold text-gray-900">{agency.linked_projects}</p>
                <p className="text-xs text-gray-500">Projects</p>
              </div>
              <div className="text-center border-l border-r">
                <p className="text-lg font-bold text-gray-900">{agency.performance_rating}</p>
                <p className="text-xs text-gray-500">Rating</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-gray-900">{agency.success_rate}%</p>
                <p className="text-xs text-gray-500">Success</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <Link
                to={`/agencies/${agency._id}`}
                className="btn btn-sm btn-outline flex-1"
              >
                <Eye className="w-3 h-3 mr-1" />
                View Details
              </Link>
              <button className="btn btn-sm btn-outline">
                <Edit className="w-3 h-3" />
              </button>
            </div>

            {/* Footer */}
            <div className="mt-4 pt-4 border-t text-xs text-gray-500 flex items-center justify-between">
              <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                <span>Since {new Date(agency.onboarding_date).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</span>
              </div>
              <span>Reg: {agency.registration_number.split('/').pop()}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredAgencies.length === 0 && (
        <div className="card text-center py-12">
          <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No agencies found</h3>
          <p className="text-gray-600 mb-4">
            Try adjusting your search or filter criteria
          </p>
          <button className="btn btn-primary" onClick={() => {
            setSearchTerm('');
            setFilterType('All');
            setFilterStatus('All');
            setFilterState('All');
          }}>
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Agencies;
