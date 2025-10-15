import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../store/slices/authSlice';
import { LogIn, Building2, User, Shield, Briefcase } from 'lucide-react';

const Login = () => {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.auth);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(login(formData));
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Quick login function for demo credentials
  const quickLogin = (username, password) => {
    setFormData({ username, password });
    dispatch(login({ username, password }));
  };

  // Demo credentials
  const demoAccounts = [
    {
      role: 'Central Administrator',
      icon: Shield,
      username: 'central_admin',
      password: 'Admin@123',
      description: 'Full system access',
      color: 'blue',
    },
    {
      role: 'State Agency - UP',
      icon: Building2,
      username: 'up_nodal',
      password: 'Admin@123',
      description: 'State Health Department',
      color: 'purple',
    },
    {
      role: 'District Agency - Lucknow',
      icon: User,
      username: 'district_lucknow',
      password: 'Admin@123',
      description: 'District Health Society',
      color: 'green',
    },
    {
      role: 'Executing Agency',
      icon: Briefcase,
      username: 'agency_exec',
      password: 'Admin@123',
      description: 'Project execution',
      color: 'yellow',
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100">
      <div className="max-w-md w-full mx-4">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-gov-orange via-gov-white to-gov-green rounded-full mb-4 shadow-lg">
            <span className="text-3xl font-bold text-gov-blue">PM</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">PM-AJAY CONNECT</h1>
          <p className="text-gray-600 mt-2">Unified Governance Dashboard</p>
          <p className="text-sm text-gray-500 mt-1">Ministry of Social Justice and Empowerment</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-xl shadow-2xl p-8">
          <div className="flex items-center justify-center mb-6">
            <LogIn className="w-8 h-8 text-primary-600 mr-2" />
            <h2 className="text-2xl font-semibold text-gray-900">Login</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="username" className="label">
                Username or Email
              </label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="input-field"
                placeholder="Enter your username"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="label">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="input-field"
                placeholder="Enter your password"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="spinner w-5 h-5 border-2"></div>
              ) : (
                <>
                  <LogIn className="w-5 h-5 mr-2" />
                  Login
                </>
              )}
            </button>
          </form>

          {/* Demo Credentials - Enhanced */}
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-700">Quick Login (Demo)</h3>
              <span className="text-xs text-gray-500">Click to login</span>
            </div>
            
            <div className="grid grid-cols-1 gap-3">
              {demoAccounts.map((account) => {
                const Icon = account.icon;
                const colorClasses = {
                  blue: 'bg-blue-50 hover:bg-blue-100 border-blue-200 text-blue-900',
                  purple: 'bg-purple-50 hover:bg-purple-100 border-purple-200 text-purple-900',
                  green: 'bg-green-50 hover:bg-green-100 border-green-200 text-green-900',
                  yellow: 'bg-yellow-50 hover:bg-yellow-100 border-yellow-200 text-yellow-900',
                };
                
                return (
                  <button
                    key={account.username}
                    type="button"
                    onClick={() => quickLogin(account.username, account.password)}
                    disabled={loading}
                    className={`p-3 border-2 rounded-lg transition-all duration-200 text-left ${colorClasses[account.color]} disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    <div className="flex items-start gap-3">
                      <Icon className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate">{account.role}</p>
                        <p className="text-xs opacity-75 truncate">{account.description}</p>
                        <p className="text-xs opacity-60 mt-1 font-mono">{account.username}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Additional Info */}
            <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-xs text-gray-600 text-center">
                <strong>Note:</strong> These are demo credentials for testing purposes.
                <br />
                All passwords are: <code className="bg-gray-200 px-1 rounded">Admin@123</code>
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-600 mt-6">
          © 2025 Government of India. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Login;
