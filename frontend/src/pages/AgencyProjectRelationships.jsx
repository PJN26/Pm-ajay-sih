import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  FolderKanban,
  Search,
  Filter,
  Link2,
  Unlink,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  AlertCircle,
  Users,
  Calendar,
  TrendingUp,
  MapPin,
  Award,
  Eye,
  Download,
} from 'lucide-react';
import { mockProjects, mockAgencies } from '../utils/mockData';

const AgencyProjectRelationships = () => {
  const [viewMode, setViewMode] = useState('matrix'); // 'matrix', 'list', 'graph'
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAgency, setSelectedAgency] = useState('');
  const [selectedComponent, setSelectedComponent] = useState('');
  const [showAssignModal, setShowAssignModal] = useState(false);

  // Build relationship data
  const relationships = useMemo(() => {
    return mockProjects.map(project => ({
      project_id: project._id,
      project_code: project.project_code,
      project_name: project.project_name,
      component: project.component_id.name,
      implementing_agency_id: project.implementing_agency_id,
      implementing_agency: mockAgencies.find(a => a._id === project.implementing_agency_id),
      executing_agency_id: project.executing_agency_id,
      executing_agency: mockAgencies.find(a => a._id === project.executing_agency_id),
      status: project.status,
      progress: project.progress_percentage,
      fund_sanctioned: project.fund_sanctioned,
      start_date: project.start_date,
      end_date: project.end_date,
    }));
  }, []);

  // Filter relationships
  const filteredRelationships = useMemo(() => {
    return relationships.filter(rel => {
      const matchesSearch = 
        searchTerm === '' ||
        rel.project_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        rel.project_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        rel.implementing_agency?.name.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesAgency = 
        !selectedAgency ||
        rel.implementing_agency_id === selectedAgency ||
        rel.executing_agency_id === selectedAgency;

      const matchesComponent = 
        !selectedComponent ||
        rel.component === selectedComponent;

      return matchesSearch && matchesAgency && matchesComponent;
    });
  }, [relationships, searchTerm, selectedAgency, selectedComponent]);

  // Calculate statistics
  const stats = useMemo(() => {
    const totalRelationships = relationships.length;
    const uniqueAgencies = new Set([
      ...relationships.map(r => r.implementing_agency_id),
      ...relationships.map(r => r.executing_agency_id).filter(Boolean),
    ]).size;

    const activeRelationships = relationships.filter(
      r => r.status === 'In Progress' || r.status === 'Under Review'
    ).length;

    const avgProjectsPerAgency = totalRelationships / uniqueAgencies;

    return {
      totalRelationships,
      uniqueAgencies,
      activeRelationships,
      avgProjectsPerAgency: avgProjectsPerAgency.toFixed(1),
    };
  }, [relationships]);

  // Agency-Project Matrix
  const agencyProjectMatrix = useMemo(() => {
    const matrix = {};
    mockAgencies.forEach(agency => {
      matrix[agency._id] = {
        agency: agency,
        implementing: relationships.filter(r => r.implementing_agency_id === agency._id),
        executing: relationships.filter(r => r.executing_agency_id === agency._id),
      };
    });
    return matrix;
  }, [relationships]);

  const getStatusBadge = (status) => {
    const badges = {
      'Completed': 'bg-green-100 text-green-800',
      'In Progress': 'bg-blue-100 text-blue-800',
      'Under Review': 'bg-yellow-100 text-yellow-800',
      'Draft': 'bg-gray-100 text-gray-800',
    };
    return badges[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Agency-Project Relationships</h1>
          <p className="text-gray-600 mt-2">Manage and visualize connections between agencies and projects</p>
        </div>
        <div className="flex gap-3">
          <button className="btn btn-outline">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </button>
          <button 
            onClick={() => setShowAssignModal(true)}
            className="btn btn-primary"
          >
            <Plus className="w-4 h-4 mr-2" />
            Assign Project
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-blue-600 font-medium">Total Relationships</span>
            <Link2 className="w-5 h-5 text-blue-600 opacity-50" />
          </div>
          <p className="text-2xl font-bold text-blue-900">{stats.totalRelationships}</p>
        </div>

        <div className="card bg-gradient-to-br from-purple-50 to-purple-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-purple-600 font-medium">Unique Agencies</span>
            <Building2 className="w-5 h-5 text-purple-600 opacity-50" />
          </div>
          <p className="text-2xl font-bold text-purple-900">{stats.uniqueAgencies}</p>
        </div>

        <div className="card bg-gradient-to-br from-green-50 to-green-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-green-600 font-medium">Active Relationships</span>
            <CheckCircle className="w-5 h-5 text-green-600 opacity-50" />
          </div>
          <p className="text-2xl font-bold text-green-900">{stats.activeRelationships}</p>
        </div>

        <div className="card bg-gradient-to-br from-yellow-50 to-yellow-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-yellow-600 font-medium">Avg Projects/Agency</span>
            <TrendingUp className="w-5 h-5 text-yellow-600 opacity-50" />
          </div>
          <p className="text-2xl font-bold text-yellow-900">{stats.avgProjectsPerAgency}</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="card">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search projects or agencies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <select
            value={selectedAgency}
            onChange={(e) => setSelectedAgency(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value="">All Agencies</option>
            {mockAgencies.map(agency => (
              <option key={agency._id} value={agency._id}>{agency.name}</option>
            ))}
          </select>

          <select
            value={selectedComponent}
            onChange={(e) => setSelectedComponent(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value="">All Components</option>
            <option value="PMAGY">PMAGY</option>
            <option value="GIA">GIA</option>
            <option value="BJRCY">BJRCY</option>
          </select>

          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('matrix')}
              className={`btn ${viewMode === 'matrix' ? 'btn-primary' : 'btn-outline'}`}
            >
              Matrix
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`btn ${viewMode === 'list' ? 'btn-primary' : 'btn-outline'}`}
            >
              List
            </button>
          </div>
        </div>
      </div>

      {/* Matrix View */}
      {viewMode === 'matrix' && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Agency-Project Matrix</h3>
          <div className="space-y-4">
            {Object.values(agencyProjectMatrix)
              .filter(item => 
                !selectedAgency || item.agency._id === selectedAgency
              )
              .map(item => (
                <div key={item.agency._id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                        <Building2 className="w-6 h-6 text-primary-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{item.agency.name}</h4>
                        <p className="text-sm text-gray-500">{item.agency.agency_code}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`badge badge-sm ${
                            item.agency.type === 'Implementing' ? 'bg-blue-100 text-blue-800' :
                            item.agency.type === 'Executing' ? 'bg-purple-100 text-purple-800' :
                            'bg-indigo-100 text-indigo-800'
                          }`}>
                            {item.agency.type}
                          </span>
                          <span className="text-xs text-gray-500">
                            <MapPin className="w-3 h-3 inline mr-1" />
                            {item.agency.state}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 mb-1">
                        <Award className="w-4 h-4 text-yellow-500" />
                        <span className="font-semibold text-gray-900">{item.agency.performanceRating}</span>
                      </div>
                      <p className="text-xs text-gray-500">{item.agency.successRate}% success</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Implementing Projects */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="text-sm font-medium text-gray-700">Implementing</h5>
                        <span className="text-xs text-gray-500">{item.implementing.length} projects</span>
                      </div>
                      <div className="space-y-2 max-h-60 overflow-y-auto">
                        {item.implementing.length > 0 ? (
                          item.implementing.map(rel => (
                            <Link
                              key={rel.project_id}
                              to={`/projects/${rel.project_id}`}
                              className="block p-2 bg-gray-50 hover:bg-gray-100 rounded transition-colors"
                            >
                              <p className="text-sm font-medium text-gray-900 truncate">{rel.project_name}</p>
                              <div className="flex items-center justify-between mt-1">
                                <span className="text-xs text-gray-500">{rel.project_code}</span>
                                <span className={`badge badge-sm ${getStatusBadge(rel.status)}`}>
                                  {rel.status}
                                </span>
                              </div>
                              <div className="flex items-center gap-2 mt-2">
                                <div className="flex-1 bg-gray-200 rounded-full h-1">
                                  <div
                                    className="bg-primary-600 h-1 rounded-full"
                                    style={{ width: `${rel.progress}%` }}
                                  ></div>
                                </div>
                                <span className="text-xs text-gray-600">{rel.progress}%</span>
                              </div>
                            </Link>
                          ))
                        ) : (
                          <p className="text-sm text-gray-400 text-center py-4">No implementing projects</p>
                        )}
                      </div>
                    </div>

                    {/* Executing Projects */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="text-sm font-medium text-gray-700">Executing</h5>
                        <span className="text-xs text-gray-500">{item.executing.length} projects</span>
                      </div>
                      <div className="space-y-2 max-h-60 overflow-y-auto">
                        {item.executing.length > 0 ? (
                          item.executing.map(rel => (
                            <Link
                              key={rel.project_id}
                              to={`/projects/${rel.project_id}`}
                              className="block p-2 bg-gray-50 hover:bg-gray-100 rounded transition-colors"
                            >
                              <p className="text-sm font-medium text-gray-900 truncate">{rel.project_name}</p>
                              <div className="flex items-center justify-between mt-1">
                                <span className="text-xs text-gray-500">{rel.project_code}</span>
                                <span className={`badge badge-sm ${getStatusBadge(rel.status)}`}>
                                  {rel.status}
                                </span>
                              </div>
                              <div className="flex items-center gap-2 mt-2">
                                <div className="flex-1 bg-gray-200 rounded-full h-1">
                                  <div
                                    className="bg-purple-600 h-1 rounded-full"
                                    style={{ width: `${rel.progress}%` }}
                                  ></div>
                                </div>
                                <span className="text-xs text-gray-600">{rel.progress}%</span>
                              </div>
                            </Link>
                          ))
                        ) : (
                          <p className="text-sm text-gray-400 text-center py-4">No executing projects</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Relationship List</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Project</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Component</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Implementing Agency</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Executing Agency</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Progress</th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredRelationships.map((rel) => (
                  <tr key={rel.project_id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-gray-900">{rel.project_name}</p>
                        <p className="text-sm text-gray-500">{rel.project_code}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="badge bg-primary-50 text-primary-700">{rel.component}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-blue-500" />
                        <span className="text-sm text-gray-900">{rel.implementing_agency?.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {rel.executing_agency ? (
                        <div className="flex items-center gap-2">
                          <Building2 className="w-4 h-4 text-purple-500" />
                          <span className="text-sm text-gray-900">{rel.executing_agency.name}</span>
                        </div>
                      ) : (
                        <span className="text-sm text-gray-400">Not assigned</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`badge ${getStatusBadge(rel.status)}`}>{rel.status}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[100px]">
                          <div
                            className="bg-primary-600 h-2 rounded-full"
                            style={{ width: `${rel.progress}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-gray-900 min-w-[40px]">{rel.progress}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <Link
                          to={`/projects/${rel.project_id}`}
                          className="text-primary-600 hover:text-primary-700"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button className="text-blue-600 hover:text-blue-700">
                          <Edit className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Quick Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Most Active Agencies</h3>
          <div className="space-y-3">
            {mockAgencies
              .map(agency => ({
                ...agency,
                projectCount: relationships.filter(
                  r => r.implementing_agency_id === agency._id || r.executing_agency_id === agency._id
                ).length,
              }))
              .sort((a, b) => b.projectCount - a.projectCount)
              .slice(0, 5)
              .map((agency, index) => (
                <div key={agency._id} className="flex items-center gap-3">
                  <span className="w-6 h-6 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-xs font-bold">
                    {index + 1}
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{agency.name}</p>
                    <p className="text-xs text-gray-500">{agency.projectCount} projects</p>
                  </div>
                </div>
              ))}
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Component Distribution</h3>
          <div className="space-y-3">
            {['PMAGY', 'GIA', 'BJRCY'].map(component => {
              const count = relationships.filter(r => r.component === component).length;
              const percentage = (count / relationships.length) * 100;
              
              return (
                <div key={component}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{component}</span>
                    <span className="text-sm text-gray-600">{count}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Relationship Health</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div>
                <p className="text-sm text-green-700 font-medium">Active</p>
                <p className="text-xs text-green-600">On track</p>
              </div>
              <p className="text-2xl font-bold text-green-900">{stats.activeRelationships}</p>
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div>
                <p className="text-sm text-blue-700 font-medium">Completed</p>
                <p className="text-xs text-blue-600">Successful</p>
              </div>
              <p className="text-2xl font-bold text-blue-900">
                {relationships.filter(r => r.status === 'Completed').length}
              </p>
            </div>
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <div>
                <p className="text-sm text-yellow-700 font-medium">Under Review</p>
                <p className="text-xs text-yellow-600">Need attention</p>
              </div>
              <p className="text-2xl font-bold text-yellow-900">
                {relationships.filter(r => r.status === 'Under Review').length}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgencyProjectRelationships;
