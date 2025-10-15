import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Building2,
  MapPin,
  Calendar,
  DollarSign,
  Users,
  TrendingUp,
  CheckCircle,
  Clock,
  FileText,
  Download,
  Upload,
  Edit,
  MoreVertical,
  AlertCircle,
  Target,
  Activity,
  Briefcase,
  Plus,
  Circle,
} from 'lucide-react';
import { mockProjects, mockMilestones, mockDocuments, mockFundFlows, mockAgencies } from '../utils/mockData';

const ProjectDetails = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('overview');

  // Find project by ID
  const project = useMemo(() => {
    return mockProjects.find(p => p._id === id);
  }, [id]);

  // Get project milestones
  const milestones = useMemo(() => {
    return mockMilestones.filter(m => m.project_id === id);
  }, [id]);

  // Get project documents
  const documents = useMemo(() => {
    return mockDocuments.filter(d => d.project_id === id);
  }, [id]);

  // Get project fund flows
  const fundFlows = useMemo(() => {
    return mockFundFlows.filter(f => f.project_id === id);
  }, [id]);

  // Get agencies
  const implementingAgency = useMemo(() => {
    return mockAgencies.find(a => a._id === project?.implementing_agency_id);
  }, [project]);

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <AlertCircle className="w-16 h-16 text-gray-300 mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Project Not Found</h2>
        <p className="text-gray-600 mb-6">The project you're looking for doesn't exist.</p>
        <Link to="/projects" className="btn btn-primary">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Projects
        </Link>
      </div>
    );
  }

  const getStatusBadge = (status) => {
    const badges = {
      'Completed': 'bg-green-100 text-green-800',
      'In Progress': 'bg-blue-100 text-blue-800',
      'Under Review': 'bg-yellow-100 text-yellow-800',
      'Draft': 'bg-gray-100 text-gray-800',
      'Approved': 'bg-green-100 text-green-800',
      'Rejected': 'bg-red-100 text-red-800',
    };
    return badges[status] || 'bg-gray-100 text-gray-800';
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'milestones', label: 'Milestones', icon: Target },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'funds', label: 'Fund Flow', icon: DollarSign },
    { id: 'agencies', label: 'Agencies', icon: Building2 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/projects" className="btn btn-outline">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{project.project_name}</h1>
            <p className="text-gray-600 mt-1">{project.project_code}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="btn btn-outline">
            <Edit className="w-4 h-4 mr-2" />
            Edit
          </button>
          <button className="btn btn-outline">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Key Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="card bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-blue-600 font-medium">Status</span>
            <Activity className="w-5 h-5 text-blue-600 opacity-50" />
          </div>
          <span className={`badge ${getStatusBadge(project.status)}`}>
            {project.status}
          </span>
        </div>

        <div className="card bg-gradient-to-br from-green-50 to-green-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-green-600 font-medium">Progress</span>
            <TrendingUp className="w-5 h-5 text-green-600 opacity-50" />
          </div>
          <p className="text-2xl font-bold text-green-900">{project.progress_percentage}%</p>
        </div>

        <div className="card bg-gradient-to-br from-purple-50 to-purple-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-purple-600 font-medium">Sanctioned</span>
            <DollarSign className="w-5 h-5 text-purple-600 opacity-50" />
          </div>
          <p className="text-2xl font-bold text-purple-900">
            ₹{(project.fund_sanctioned / 10000000).toFixed(2)}Cr
          </p>
        </div>

        <div className="card bg-gradient-to-br from-yellow-50 to-yellow-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-yellow-600 font-medium">Utilized</span>
            <CheckCircle className="w-5 h-5 text-yellow-600 opacity-50" />
          </div>
          <p className="text-2xl font-bold text-yellow-900">
            ₹{(project.fund_utilized / 10000000).toFixed(2)}Cr
          </p>
        </div>

        <div className="card bg-gradient-to-br from-pink-50 to-pink-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-pink-600 font-medium">Beneficiaries</span>
            <Users className="w-5 h-5 text-pink-600 opacity-50" />
          </div>
          <p className="text-2xl font-bold text-pink-900">
            {project.beneficiaries_reached}/{project.beneficiaries_target}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="card">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-primary-600 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                  {tab.id === 'documents' && (
                    <span className="ml-1 bg-gray-100 text-gray-600 text-xs rounded-full px-2 py-0.5">
                      {documents.length}
                    </span>
                  )}
                  {tab.id === 'milestones' && (
                    <span className="ml-1 bg-gray-100 text-gray-600 text-xs rounded-full px-2 py-0.5">
                      {milestones.length}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Basic Information */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <Briefcase className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">Component</p>
                        <p className="font-medium text-gray-900">{project.component_id.name}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">Location</p>
                        <p className="font-medium text-gray-900">{project.district}, {project.state}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">Duration</p>
                        <p className="font-medium text-gray-900">
                          {new Date(project.start_date).toLocaleDateString('en-IN')} - {new Date(project.end_date).toLocaleDateString('en-IN')}
                        </p>
                        <p className="text-xs text-gray-500">{project.duration_months} months</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">Last Updated</p>
                        <p className="font-medium text-gray-900">
                          {new Date(project.updated_at).toLocaleDateString('en-IN')}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Fund Summary */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Fund Summary</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">Sanctioned Amount</span>
                        <span className="font-bold text-gray-900">
                          ₹{(project.fund_sanctioned / 10000000).toFixed(2)} Cr
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '100%' }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">Released Amount</span>
                        <span className="font-bold text-green-600">
                          ₹{(project.fund_released / 10000000).toFixed(2)} Cr
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-600 h-2 rounded-full"
                          style={{ width: `${(project.fund_released / project.fund_sanctioned) * 100}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        {((project.fund_released / project.fund_sanctioned) * 100).toFixed(1)}% of sanctioned
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">Utilized Amount</span>
                        <span className="font-bold text-purple-600">
                          ₹{(project.fund_utilized / 10000000).toFixed(2)} Cr
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-purple-600 h-2 rounded-full"
                          style={{ width: `${(project.fund_utilized / project.fund_sanctioned) * 100}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        {((project.fund_utilized / project.fund_sanctioned) * 100).toFixed(1)}% of sanctioned
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Project Description</h3>
                <p className="text-gray-700 leading-relaxed">{project.description}</p>
              </div>

              {/* Objectives */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Objectives</h3>
                <p className="text-gray-700 leading-relaxed">{project.objectives}</p>
              </div>

              {/* Beneficiaries */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
                  <p className="text-sm text-blue-600 mb-1">Target Beneficiaries</p>
                  <p className="text-3xl font-bold text-blue-900">{project.beneficiaries_target}</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
                  <p className="text-sm text-green-600 mb-1">Beneficiaries Reached</p>
                  <p className="text-3xl font-bold text-green-900">{project.beneficiaries_reached}</p>
                  <p className="text-xs text-green-600 mt-1">
                    {((project.beneficiaries_reached / project.beneficiaries_target) * 100).toFixed(1)}% achieved
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Milestones Tab */}
          {activeTab === 'milestones' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Project Milestones</h3>
                <button className="btn btn-primary btn-sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Milestone
                </button>
              </div>

              {/* Timeline */}
              <div className="relative">
                {milestones.map((milestone, index) => (
                  <div key={milestone._id} className="relative pb-8">
                    {/* Timeline Line */}
                    {index !== milestones.length - 1 && (
                      <span
                        className="absolute left-5 top-5 -ml-px h-full w-0.5 bg-gray-200"
                        aria-hidden="true"
                      ></span>
                    )}

                    <div className="relative flex items-start space-x-4">
                      {/* Timeline Icon */}
                      <div
                        className={`relative flex h-10 w-10 items-center justify-center rounded-full ${
                          milestone.status === 'Completed'
                            ? 'bg-green-100'
                            : milestone.status === 'In Progress'
                            ? 'bg-blue-100'
                            : 'bg-gray-100'
                        }`}
                      >
                        {milestone.status === 'Completed' ? (
                          <CheckCircle className="h-5 w-5 text-green-600" />
                        ) : milestone.status === 'In Progress' ? (
                          <Clock className="h-5 w-5 text-blue-600" />
                        ) : (
                          <Circle className="h-5 w-5 text-gray-400" />
                        )}
                      </div>

                      {/* Milestone Card */}
                      <div className="flex-1 card">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 mb-1">
                              {milestone.milestone_name}
                            </h4>
                            <p className="text-sm text-gray-600 mb-3">{milestone.description}</p>

                            <div className="grid grid-cols-2 gap-4 mb-3">
                              <div>
                                <p className="text-xs text-gray-500">Target Date</p>
                                <p className="text-sm font-medium text-gray-900">
                                  {new Date(milestone.target_date).toLocaleDateString('en-IN')}
                                </p>
                              </div>
                              {milestone.completion_date && (
                                <div>
                                  <p className="text-xs text-gray-500">Completed On</p>
                                  <p className="text-sm font-medium text-green-600">
                                    {new Date(milestone.completion_date).toLocaleDateString('en-IN')}
                                  </p>
                                </div>
                              )}
                              <div>
                                <p className="text-xs text-gray-500">Responsible Person</p>
                                <p className="text-sm font-medium text-gray-900">
                                  {milestone.responsible_person}
                                </p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500">Progress</p>
                                <div className="flex items-center gap-2">
                                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                                    <div
                                      className={`h-2 rounded-full ${
                                        milestone.status === 'Completed'
                                          ? 'bg-green-600'
                                          : milestone.status === 'In Progress'
                                          ? 'bg-blue-600'
                                          : 'bg-gray-400'
                                      }`}
                                      style={{ width: `${milestone.progress_percentage}%` }}
                                    ></div>
                                  </div>
                                  <span className="text-xs font-medium text-gray-600">
                                    {milestone.progress_percentage}%
                                  </span>
                                </div>
                              </div>
                            </div>

                            {milestone.deliverables && milestone.deliverables.length > 0 && (
                              <div className="mb-3">
                                <p className="text-xs text-gray-500 mb-2">Deliverables:</p>
                                <div className="flex flex-wrap gap-2">
                                  {milestone.deliverables.map((deliverable, idx) => (
                                    <span
                                      key={idx}
                                      className="badge badge-sm bg-blue-50 text-blue-700"
                                    >
                                      {deliverable}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}

                            {milestone.remarks && (
                              <div className="p-3 bg-gray-50 rounded-lg">
                                <p className="text-xs text-gray-500 mb-1">Remarks:</p>
                                <p className="text-sm text-gray-700">{milestone.remarks}</p>
                              </div>
                            )}
                          </div>

                          <span className={`badge ${getStatusBadge(milestone.status)} ml-4`}>
                            {milestone.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Documents Tab */}
          {activeTab === 'documents' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Project Documents</h3>
                <button className="btn btn-primary btn-sm">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Document
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {documents.map((doc) => (
                  <div key={doc._id} className="card hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                          <FileText className="w-6 h-6 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 mb-1">{doc.document_name}</h4>
                          <p className="text-sm text-gray-600 mb-2">Type: {doc.document_type}</p>
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span>File: {doc.file_name}</span>
                            <span>Size: {doc.file_size}</span>
                            <span>Version: {doc.version}</span>
                          </div>
                          <div className="flex items-center gap-4 text-xs text-gray-500 mt-2">
                            <span>Uploaded by: {doc.uploaded_by}</span>
                            <span>Date: {new Date(doc.uploaded_at).toLocaleDateString('en-IN')}</span>
                          </div>
                          {doc.remarks && (
                            <p className="text-sm text-gray-600 mt-2 p-2 bg-gray-50 rounded">
                              {doc.remarks}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`badge ${getStatusBadge(doc.status)}`}>
                          {doc.status}
                        </span>
                        <button className="btn btn-sm btn-outline">
                          <Download className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Fund Flow Tab */}
          {activeTab === 'funds' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Fund Flow History</h3>

              <div className="space-y-4">
                {fundFlows.map((flow) => (
                  <div key={flow._id} className="card hover:shadow-md transition-shadow">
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
                            <span className="badge bg-blue-50 text-blue-700">
                              PFMS: {flow.pfms_status}
                            </span>
                          )}
                        </div>

                        <div className="grid grid-cols-3 gap-4 mb-3">
                          <div>
                            <p className="text-xs text-gray-500">Amount</p>
                            <p className="text-lg font-bold text-gray-900">
                              ₹{(flow.amount / 10000000).toFixed(2)} Cr
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Transaction Date</p>
                            <p className="text-sm font-medium text-gray-900">
                              {new Date(flow.transaction_date).toLocaleDateString('en-IN')}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Transaction ID</p>
                            <p className="text-sm font-medium text-gray-900">{flow.transaction_id}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-sm text-gray-600">From:</span>
                          <span className="text-sm font-medium text-gray-900">{flow.source}</span>
                          <span className="text-gray-400">→</span>
                          <span className="text-sm text-gray-600">To:</span>
                          <span className="text-sm font-medium text-gray-900">{flow.destination}</span>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-xs text-gray-500">
                          {flow.released_by && <span>Released by: {flow.released_by}</span>}
                          {flow.approved_by && <span>Approved by: {flow.approved_by}</span>}
                        </div>

                        {flow.remarks && (
                          <p className="text-sm text-gray-600 mt-2 p-2 bg-gray-50 rounded">
                            {flow.remarks}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Agencies Tab */}
          {activeTab === 'agencies' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Associated Agencies</h3>

              {implementingAgency && (
                <div className="card">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                      <Building2 className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{implementingAgency.name}</h4>
                      <p className="text-sm text-gray-500">Implementing Agency</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs text-gray-500">Agency Code</p>
                      <p className="text-sm font-medium text-gray-900">{implementingAgency.agency_code}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Contact Person</p>
                      <p className="text-sm font-medium text-gray-900">{implementingAgency.contact_person}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Phone</p>
                      <p className="text-sm font-medium text-gray-900">{implementingAgency.phone}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
