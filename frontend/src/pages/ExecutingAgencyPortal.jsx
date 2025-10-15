import { useState } from 'react';
import { 
  Building2, 
  CheckCircle, 
  Clock, 
  XCircle, 
  Search,
  FileText,
  MapPin,
  Phone,
  Mail,
  User,
  Calendar,
  AlertCircle,
  DollarSign
} from 'lucide-react';

const ExecutingAgencyPortal = () => {
  const [activeTab, setActiveTab] = useState('register');
  const [searchId, setSearchId] = useState('');
  const [applicationStatus, setApplicationStatus] = useState(null);
  const [isSearching, setIsSearching] = useState(false);

  // Form state for registration
  const [formData, setFormData] = useState({
    agencyName: '',
    agencyType: 'IMPLEMENTING',
    registrationNumber: '',
    panNumber: '',
    contactPerson: '',
    email: '',
    phone: '',
    address: '',
    state: '',
    district: '',
    pincode: '',
    bankName: '',
    accountNumber: '',
    ifscCode: '',
    description: ''
  });

  // Mock data for status checking
  const mockApplications = {
    'REG-2025-001': {
      id: 'REG-2025-001',
      agencyName: 'Community Health Center - Sample',
      status: 'pending',
      submittedDate: '2025-10-10',
      lastUpdated: '2025-10-12',
      remarks: 'Application under review by district office'
    },
    'REG-2025-002': {
      id: 'REG-2025-002',
      agencyName: 'Rural Health Initiative',
      status: 'approved',
      submittedDate: '2025-09-25',
      lastUpdated: '2025-10-01',
      approvedDate: '2025-10-01',
      remarks: 'Application approved. Agency code: EXEC-RH-001'
    },
    'REG-2025-003': {
      id: 'REG-2025-003',
      agencyName: 'Mobile Health Services',
      status: 'rejected',
      submittedDate: '2025-09-15',
      lastUpdated: '2025-09-20',
      remarks: 'Incomplete documentation. Please resubmit with valid PAN and registration certificates.'
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Implement actual API call
    alert('Registration submitted successfully! Your Application ID: REG-2025-' + Math.floor(Math.random() * 1000));
    // Reset form
    setFormData({
      agencyName: '',
      agencyType: 'IMPLEMENTING',
      registrationNumber: '',
      panNumber: '',
      contactPerson: '',
      email: '',
      phone: '',
      address: '',
      state: '',
      district: '',
      pincode: '',
      bankName: '',
      accountNumber: '',
      ifscCode: '',
      description: ''
    });
  };

  const handleStatusCheck = (e) => {
    e.preventDefault();
    setIsSearching(true);
    
    // Simulate API call
    setTimeout(() => {
      const result = mockApplications[searchId];
      setApplicationStatus(result || null);
      setIsSearching(false);
    }, 1000);
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: {
        icon: Clock,
        text: 'Pending Review',
        className: 'bg-yellow-100 text-yellow-800 border-yellow-200'
      },
      approved: {
        icon: CheckCircle,
        text: 'Approved',
        className: 'bg-green-100 text-green-800 border-green-200'
      },
      rejected: {
        icon: XCircle,
        text: 'Rejected',
        className: 'bg-red-100 text-red-800 border-red-200'
      }
    };

    const config = statusConfig[status] || statusConfig.pending;
    const Icon = config.icon;

    return (
      <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 font-semibold ${config.className}`}>
        <Icon className="w-5 h-5" />
        {config.text}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg shadow-lg p-8 text-white">
        <div className="flex items-center gap-4">
          <Building2 className="w-12 h-12" />
          <div>
            <h1 className="text-3xl font-bold">Executing Agency Portal</h1>
            <p className="text-blue-100 mt-1">Register your agency and track application status</p>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-lg shadow-md">
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
            <button
              onClick={() => setActiveTab('register')}
              className={`flex-1 py-4 px-6 text-center border-b-2 font-medium transition-colors ${
                activeTab === 'register'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <FileText className="w-5 h-5 inline-block mr-2" />
              Register Agency
            </button>
            <button
              onClick={() => setActiveTab('status')}
              className={`flex-1 py-4 px-6 text-center border-b-2 font-medium transition-colors ${
                activeTab === 'status'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Search className="w-5 h-5 inline-block mr-2" />
              Check Status
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-8">
          {activeTab === 'register' ? (
            // Registration Form
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Agency Registration Form</h2>
              <p className="text-gray-600 mb-8">
                Fill in the details below to register your agency as an executing partner for PM-AJAY projects.
              </p>

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Basic Information */}
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-blue-600" />
                    Basic Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Agency Name *
                      </label>
                      <input
                        type="text"
                        name="agencyName"
                        value={formData.agencyName}
                        onChange={handleInputChange}
                        className="input-field"
                        placeholder="Enter agency name"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Registration Number *
                      </label>
                      <input
                        type="text"
                        name="registrationNumber"
                        value={formData.registrationNumber}
                        onChange={handleInputChange}
                        className="input-field"
                        placeholder="Enter registration number"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        PAN Number *
                      </label>
                      <input
                        type="text"
                        name="panNumber"
                        value={formData.panNumber}
                        onChange={handleInputChange}
                        className="input-field"
                        placeholder="Enter PAN number"
                        required
                        maxLength="10"
                      />
                    </div>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <User className="w-5 h-5 text-blue-600" />
                    Contact Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Contact Person Name *
                      </label>
                      <input
                        type="text"
                        name="contactPerson"
                        value={formData.contactPerson}
                        onChange={handleInputChange}
                        className="input-field"
                        placeholder="Enter contact person name"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="input-field"
                        placeholder="agency@example.com"
                        required
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="input-field"
                        placeholder="+91-XXXXXXXXXX"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Address Information */}
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    Address Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Address *
                      </label>
                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        className="input-field"
                        rows="3"
                        placeholder="Enter complete address"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        State *
                      </label>
                      <select
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        className="input-field"
                        required
                      >
                        <option value="">Select State</option>
                        <option value="Uttar Pradesh">Uttar Pradesh</option>
                        <option value="Maharashtra">Maharashtra</option>
                        <option value="Bihar">Bihar</option>
                        <option value="West Bengal">West Bengal</option>
                        <option value="Rajasthan">Rajasthan</option>
                        <option value="Delhi">Delhi</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        District *
                      </label>
                      <input
                        type="text"
                        name="district"
                        value={formData.district}
                        onChange={handleInputChange}
                        className="input-field"
                        placeholder="Enter district"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Pincode *
                      </label>
                      <input
                        type="text"
                        name="pincode"
                        value={formData.pincode}
                        onChange={handleInputChange}
                        className="input-field"
                        placeholder="Enter pincode"
                        required
                        maxLength="6"
                      />
                    </div>
                  </div>
                </div>

                {/* Bank Details */}
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-blue-600" />
                    Bank Account Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Bank Name *
                      </label>
                      <input
                        type="text"
                        name="bankName"
                        value={formData.bankName}
                        onChange={handleInputChange}
                        className="input-field"
                        placeholder="Enter bank name"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Account Number *
                      </label>
                      <input
                        type="text"
                        name="accountNumber"
                        value={formData.accountNumber}
                        onChange={handleInputChange}
                        className="input-field"
                        placeholder="Enter account number"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        IFSC Code *
                      </label>
                      <input
                        type="text"
                        name="ifscCode"
                        value={formData.ifscCode}
                        onChange={handleInputChange}
                        className="input-field"
                        placeholder="Enter IFSC code"
                        required
                        maxLength="11"
                      />
                    </div>
                  </div>
                </div>

                {/* Additional Information */}
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Additional Information
                  </h3>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Agency Description
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      className="input-field"
                      rows="4"
                      placeholder="Describe your agency's experience and capabilities..."
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <div className="flex items-center justify-between pt-6 border-t">
                  <div className="text-sm text-gray-600">
                    <AlertCircle className="w-4 h-4 inline mr-1" />
                    All fields marked with * are mandatory
                  </div>
                  <button
                    type="submit"
                    className="btn-primary px-8 py-3"
                  >
                    Submit Registration
                  </button>
                </div>
              </form>
            </div>
          ) : (
            // Status Checking
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Check Application Status</h2>
              <p className="text-gray-600 mb-8">
                Enter your application ID to check the status of your agency registration.
              </p>

              {/* Search Form */}
              <form onSubmit={handleStatusCheck} className="mb-8">
                <div className="flex gap-4">
                  <input
                    type="text"
                    value={searchId}
                    onChange={(e) => setSearchId(e.target.value)}
                    className="input-field flex-1"
                    placeholder="Enter Application ID (e.g., REG-2025-001)"
                    required
                  />
                  <button
                    type="submit"
                    disabled={isSearching}
                    className="btn-primary px-8 flex items-center gap-2"
                  >
                    {isSearching ? (
                      <>
                        <div className="spinner w-4 h-4 border-2"></div>
                        Searching...
                      </>
                    ) : (
                      <>
                        <Search className="w-5 h-5" />
                        Search
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* Status Result */}
              {applicationStatus === null && searchId && !isSearching && (
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-lg font-semibold text-yellow-900 mb-2">
                        Application Not Found
                      </h3>
                      <p className="text-yellow-700">
                        No application found with ID: <strong>{searchId}</strong>
                      </p>
                      <p className="text-sm text-yellow-600 mt-2">
                        Please check your Application ID and try again.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {applicationStatus && (
                <div className="bg-white border-2 border-gray-200 rounded-lg p-8 shadow-lg">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        {applicationStatus.agencyName}
                      </h3>
                      <p className="text-gray-600">Application ID: <strong>{applicationStatus.id}</strong></p>
                    </div>
                    {getStatusBadge(applicationStatus.status)}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600">Submitted Date</p>
                        <p className="font-semibold text-gray-900">{applicationStatus.submittedDate}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600">Last Updated</p>
                        <p className="font-semibold text-gray-900">{applicationStatus.lastUpdated}</p>
                      </div>
                    </div>

                    {applicationStatus.approvedDate && (
                      <div className="flex items-center gap-3 md:col-span-2">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <div>
                          <p className="text-sm text-gray-600">Approved Date</p>
                          <p className="font-semibold text-green-900">{applicationStatus.approvedDate}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
                    <h4 className="font-semibold text-blue-900 mb-2">Remarks</h4>
                    <p className="text-blue-800">{applicationStatus.remarks}</p>
                  </div>
                </div>
              )}

              {/* Sample IDs for Testing */}
              <div className="mt-12 bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Sample Application IDs for Testing
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white p-4 rounded border border-gray-200">
                    <p className="font-mono text-sm text-gray-900 mb-1">REG-2025-001</p>
                    <p className="text-xs text-yellow-600">Status: Pending</p>
                  </div>
                  <div className="bg-white p-4 rounded border border-gray-200">
                    <p className="font-mono text-sm text-gray-900 mb-1">REG-2025-002</p>
                    <p className="text-xs text-green-600">Status: Approved</p>
                  </div>
                  <div className="bg-white p-4 rounded border border-gray-200">
                    <p className="font-mono text-sm text-gray-900 mb-1">REG-2025-003</p>
                    <p className="text-xs text-red-600">Status: Rejected</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExecutingAgencyPortal;
