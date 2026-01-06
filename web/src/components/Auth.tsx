import { useState, type FormEvent, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Loader2, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

interface FormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  rememberMe: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

interface AuthProps {
  mode: 'signin' | 'signup' | 'forgot-password';
}

export default function Auth({ mode }: AuthProps) {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [authMode, setAuthMode] = useState<'signin' | 'signup' | 'forgot-password'>(mode);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    rememberMe: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});

  // Update internal authMode when route changes
  useEffect(() => {
    setAuthMode(mode);
  }, [mode]);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password: string): boolean => {
    // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
    return password.length >= 8 &&
      /[A-Z]/.test(password) &&
      /[a-z]/.test(password) &&
      /[0-9]/.test(password);
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (authMode === 'signup' && !formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (authMode !== 'forgot-password') {
      if (!formData.password) {
        newErrors.password = 'Password is required';
      } else if (authMode === 'signup' && !validatePassword(formData.password)) {
        newErrors.password = 'Password must be at least 8 characters with uppercase, lowercase, and number';
      }
    }

    if (authMode === 'signup') {
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setSuccess(false);
    setErrors({});

    // Mock mode - skip API calls and go directly to dashboard
    const USE_MOCK = true;

    if (USE_MOCK) {
      // Simulate a brief loading state
      setTimeout(() => {
        login('mock-token', { id: '1', name: 'Demo User', email: formData.email });
        setSuccess(true);
        setTimeout(() => navigate('/dashboard'), 500);
      }, 500);
      return;
    }

    // Original API code (disabled in mock mode)
    try {
      if (authMode === 'signup') {
        const response = await api.post('/auth/signup', {
          name: formData.name,
          email: formData.email,
          password: formData.password,
        });
        login(response.data.token, response.data.user);
        setSuccess(true);
        setTimeout(() => navigate('/dashboard'), 1000);
      } else if (authMode === 'signin') {
        const response = await api.post('/auth/signin', {
          email: formData.email,
          password: formData.password,
        });
        login(response.data.token, response.data.user);
        setSuccess(true);
        setTimeout(() => navigate('/dashboard'), 1000);
      } else {
        // Forgot password implementation would go here
        setLoading(false); // keep false for now as not implemented
      }
    } catch (err: any) {
      console.error(err);
      const errorMessage = err.response?.data?.message || err.response?.data?.error || 'Authentication failed. Please try again.';
      setErrors(prev => ({ ...prev, email: errorMessage }));
      setLoading(false);
    }
  };

  const handleInputChange = (field: keyof FormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const switchMode = (mode: 'signin' | 'signup' | 'forgot-password') => {
    setErrors({});
    setFormData({
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      rememberMe: false,
    });
    setSuccess(false);

    // Navigate to the appropriate route
    if (mode === 'signin') {
      navigate('/signin');
    } else if (mode === 'signup') {
      navigate('/signup');
    } else if (mode === 'forgot-password') {
      navigate('/forgot');
    }
  };

  const getTitle = () => {
    switch (authMode) {
      case 'signup': return 'Create Account';
      case 'forgot-password': return 'Reset Password';
      default: return 'Welcome Back';
    }
  };

  const getSubtitle = () => {
    switch (authMode) {
      case 'signup': return 'Sign up to get started with your account';
      case 'forgot-password': return 'Enter your email to receive a reset link';
      default: return 'Sign in to continue to your account';
    }
  };



  const getSuccessMessage = () => {
    switch (authMode) {
      case 'signup': return 'Account created successfully!';
      case 'forgot-password': return 'Reset link sent to your email!';
      default: return 'Signed in successfully!';
    }
  };

  return (
    <div className="w-full max-w-[440px] mx-auto animate-[fadeIn_0.4s_ease-out]">
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-10 shadow-xl relative overflow-hidden transition-all duration-200">
        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-primary" />

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2 text-gray-900 dark:text-gray-100 tracking-tight">{getTitle()}</h1>
          <p className="text-gray-600 dark:text-gray-400 text-[0.95rem] font-normal leading-relaxed">{getSubtitle()}</p>
        </div>

        {success && (
          <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400 px-4 py-3 rounded-lg mb-6 text-center font-medium flex items-center justify-center gap-2 animate-[fadeIn_0.3s_ease]">
            <CheckCircle2 size={18} />
            {getSuccessMessage()}
          </div>
        )}

        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          {authMode === 'signup' && (
            <div className="relative">
              <label htmlFor="name" className="block mb-1.5 text-gray-900 dark:text-gray-100 text-sm font-medium">Full Name</label>
              <input
                id="name"
                type="text"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className={`w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-gray-100 text-[0.9375rem] px-4 py-3 transition-all outline-none focus:bg-white dark:focus:bg-gray-700 focus:border-primary focus:ring-4 focus:ring-primary/10 hover:border-gray-400 dark:hover:border-gray-500 ${errors.name ? 'border-red-500 bg-red-50 dark:bg-red-900/20 focus:ring-red-100' : ''}`}
              />
              {errors.name && <div className="text-red-600 dark:text-red-400 text-[0.8125rem] mt-1.5 flex items-center gap-1 font-medium">⚠ {errors.name}</div>}
            </div>
          )}

          <div className="relative">
            <label htmlFor="email" className="block mb-1.5 text-gray-900 dark:text-gray-100 text-sm font-medium">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="name@example.com"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className={`w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-gray-100 text-[0.9375rem] px-4 py-3 transition-all outline-none focus:bg-white dark:focus:bg-gray-700 focus:border-primary focus:ring-4 focus:ring-primary/10 hover:border-gray-400 dark:hover:border-gray-500 ${errors.email ? 'border-red-500 bg-red-50 dark:bg-red-900/20 focus:ring-red-100' : ''}`}
            />
            {errors.email && <div className="text-red-600 dark:text-red-400 text-[0.8125rem] mt-1.5 flex items-center gap-1 font-medium">⚠ {errors.email}</div>}
          </div>

          {authMode !== 'forgot-password' && (
            <div className="relative">
              <label htmlFor="password" className="block mb-1.5 text-gray-900 dark:text-gray-100 text-sm font-medium">Password</label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  className={`w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-gray-100 text-[0.9375rem] px-4 py-3 pr-12 transition-all outline-none focus:bg-white dark:focus:bg-gray-700 focus:border-primary focus:ring-4 focus:ring-primary/10 hover:border-gray-400 dark:hover:border-gray-500 ${errors.password ? 'border-red-500 bg-red-50 dark:bg-red-900/20 focus:ring-red-100' : ''}`}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-text-primary p-1 rounded transition-colors"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                </button>
              </div>
              {errors.password && <div className="text-red-600 dark:text-red-400 text-[0.8125rem] mt-1.5 flex items-center gap-1 font-medium">⚠ {errors.password}</div>}
            </div>
          )}

          {authMode === 'signup' && (
            <div className="relative">
              <label htmlFor="confirmPassword" className="block mb-1.5 text-gray-900 dark:text-gray-100 text-sm font-medium">Confirm Password</label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                  className={`w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-gray-100 text-[0.9375rem] px-4 py-3 pr-12 transition-all outline-none focus:bg-white dark:focus:bg-gray-700 focus:border-primary focus:ring-4 focus:ring-primary/10 hover:border-gray-400 dark:hover:border-gray-500 ${errors.confirmPassword ? 'border-red-500 bg-red-50 dark:bg-red-900/20 focus:ring-red-100' : ''}`}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1 rounded transition-colors"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                >
                  {showConfirmPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                </button>
              </div>
              {errors.confirmPassword && <div className="text-red-600 dark:text-red-400 text-[0.8125rem] mt-1.5 flex items-center gap-1 font-medium">⚠ {errors.confirmPassword}</div>}
            </div>
          )}

          {authMode === 'signin' && (
            <div className="flex items-center justify-between mt-[-0.25rem]">
              <div className="flex items-center gap-2">
                <input
                  id="rememberMe"
                  type="checkbox"
                  checked={formData.rememberMe}
                  onChange={(e) => handleInputChange('rememberMe', e.target.checked)}
                  className="w-4 h-4 border-gray-300 dark:border-gray-600 rounded text-primary focus:ring-primary/20 cursor-pointer accent-primary"
                />
                <label htmlFor="rememberMe" className="text-gray-600 dark:text-gray-400 text-sm cursor-pointer select-none">Remember me</label>
              </div>

              <div className="text-sm">
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    switchMode('forgot-password');
                  }}
                  className="text-primary hover:text-primary-hover hover:underline font-medium transition-colors"
                >
                  Forgot password?
                </a>
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full mt-2 py-3.5 px-6 bg-primary hover:bg-primary-dark text-white font-semibold rounded-full shadow-sm hover:shadow-md transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center relative overflow-hidden"
            disabled={loading}
          >
            {loading && <Loader2 className="animate-spin absolute" size={20} />}
            <span className={loading ? 'invisible' : ''}>
              {authMode === 'signup' ? 'Sign Up' : (authMode === 'forgot-password' ? 'Send Reset Link' : 'Sign In')}
            </span>

          </button>
        </form>

        <div className="flex items-center gap-4 my-8">
          <div className="flex-1 h-px bg-gray-200 dark:bg-gray-600"></div>
          <span className="text-gray-400 dark:text-gray-500 text-sm font-medium">
            {authMode === 'signup' ? 'Already have an account?' :
              authMode === 'forgot-password' ? 'Remember your password?' :
                "Don't have an account?"}
          </span>
          <div className="flex-1 h-px bg-gray-200 dark:bg-gray-600"></div>
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={() => switchMode(authMode === 'signup' ? 'signin' : 'signup')}
            className="text-primary hover:text-primary-dark font-semibold text-[0.95rem] hover:underline transition-all bg-transparent border-none p-0 cursor-pointer inline-block"
          >
            {authMode === 'signup' ? 'Sign In' : (authMode === 'forgot-password' ? 'Back to Sign In' : 'Sign Up')}
          </button>
        </div>
      </div>
    </div>
  );
}
