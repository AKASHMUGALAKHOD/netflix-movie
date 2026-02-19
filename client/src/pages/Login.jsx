import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setErrors([]);
    setLoading(true);

    // Frontend validation
    const validationErrors = [];
    if (!formData.email) {
      validationErrors.push('Email is required');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      validationErrors.push('Please enter a valid email address');
    }
    if (!formData.password) {
      validationErrors.push('Password is required');
    }

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      setLoading(false);
      return;
    }

    try {
      const response = await authAPI.login(formData);
      const { token, user } = response.data;
      
      login(token, user);
      navigate('/');
    } catch (err) {
      const errorData = err.response?.data;
      if (errorData?.errors && Array.isArray(errorData.errors)) {
        setErrors(errorData.errors);
      } else {
        setError(errorData?.message || 'Login failed. Please check your credentials.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-netflix-black flex items-center justify-center px-4">
      {/* Background Image */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: 'url(https://assets.nflxext.com/ffe/siteui/vlv3/9d3533b2-0e2b-40b2-95e0-ecd7979cc88b/a3873901-5b7c-46eb-b9fa-12fea5197bd3/IN-en-20240311-popsignuptwoweeks-perspective_alpha_website_large.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Login Form */}
      <div className="relative z-10 w-full max-w-md bg-black/80 p-8 md:p-12 rounded-lg">
        <h1 className="text-3xl font-bold text-white mb-8">Sign In</h1>
        
        {errors.length > 0 && (
          <div className="bg-netflix-red/20 border border-netflix-red rounded mb-6 text-sm">
            <div className="px-4 py-3">
              {errors.length === 1 ? (
                <p className="text-netflix-red">{errors[0]}</p>
              ) : (
                <ul className="list-disc list-inside text-netflix-red space-y-1">
                  {errors.map((err, index) => (
                    <li key={index}>{err}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {error && (
          <div className="bg-netflix-red/20 border border-netflix-red text-netflix-red px-4 py-3 rounded mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email or phone number"
              value={formData.email}
              onChange={handleChange}
              required
              autoComplete="email"
              className="netflix-input"
            />
          </div>
          
          <div>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
              className="netflix-input"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-netflix-red text-white py-3.5 rounded font-semibold text-lg hover:bg-red-700 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed mt-6"
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>

          <div className="flex items-center justify-between text-sm text-gray-400 mt-4">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded border-gray-600 bg-gray-700" />
              <span>Remember me</span>
            </label>
            <Link to="#" className="hover:underline">Need help?</Link>
          </div>
        </form>

        <div className="mt-8 text-left">
          <p className="text-gray-400">
            New to Netflix?{' '}
            <Link to="/register" className="text-white hover:underline font-semibold">
              Sign up now
            </Link>
          </p>
          <p className="text-xs text-gray-500 mt-4">
            This page is protected by Google reCAPTCHA to ensure you're not a bot.{' '}
            <Link to="#" className="text-blue-500 hover:underline">Learn more</Link>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
