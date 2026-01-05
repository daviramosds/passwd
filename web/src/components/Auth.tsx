import { useState, type FormEvent, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import './Auth.css';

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

    // Simulate API call
    setTimeout(() => {
      console.log('Form submitted:', { ...formData, mode: authMode, password: '***' });
      setLoading(false);
      setSuccess(true);

      // Reset form after success
      setTimeout(() => {
        setSuccess(false);
        if (authMode === 'forgot-password') {
          // Optional: switch back to sign in after password reset request
        }
        setFormData({
          name: '',
          email: '',
          password: '',
          confirmPassword: '',
          rememberMe: false,
        });
      }, 2000);
    }, 1500);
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

  const getButtonText = () => {
    if (loading) return '';
    switch (authMode) {
      case 'signup': return 'Sign Up';
      case 'forgot-password': return 'Send Reset Link';
      default: return 'Sign In';
    }
  };

  const getSuccessMessage = () => {
    switch (authMode) {
      case 'signup': return '✓ Account created successfully!';
      case 'forgot-password': return '✓ Reset link sent to your email!';
      default: return '✓ Signed in successfully!';
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="auth-title">{getTitle()}</h1>
          <p className="auth-subtitle">{getSubtitle()}</p>
        </div>

        {success && (
          <div className="success-message">
            {getSuccessMessage()}
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          {authMode === 'signup' && (
            <div className="input-group">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className={errors.name ? 'input-error' : ''}
              />
              {errors.name && <div className="error-message">{errors.name}</div>}
            </div>
          )}

          <div className="input-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="name@example.com"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className={errors.email ? 'input-error' : ''}
            />
            {errors.email && <div className="error-message">{errors.email}</div>}
          </div>

          {authMode !== 'forgot-password' && (
            <div className="input-group">
              <label htmlFor="password">Password</label>
              <div className="password-input-wrapper">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  className={`password-input ${errors.password ? 'input-error' : ''}`}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                </button>
              </div>
              {errors.password && <div className="error-message">{errors.password}</div>}
            </div>
          )}

          {authMode === 'signup' && (
            <div className="input-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <div className="password-input-wrapper">
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                  className={`password-input ${errors.confirmPassword ? 'input-error' : ''}`}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                >
                  {showConfirmPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                </button>
              </div>
              {errors.confirmPassword && <div className="error-message">{errors.confirmPassword}</div>}
            </div>
          )}

          {authMode === 'signin' && (
            <div className="remember-forgot-row">
              <div className="checkbox-group">
                <input
                  id="rememberMe"
                  type="checkbox"
                  checked={formData.rememberMe}
                  onChange={(e) => handleInputChange('rememberMe', e.target.checked)}
                />
                <label htmlFor="rememberMe">Remember me</label>
              </div>

              <div className="forgot-password">
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    switchMode('forgot-password');
                  }}
                >
                  Forgot password?
                </a>
              </div>
            </div>
          )}

          <button
            type="submit"
            className={`submit-button ${loading ? 'loading' : ''}`}
            disabled={loading}
          >
            {getButtonText()}
          </button>
        </form>

        <div className="auth-divider">
          <span>
            {authMode === 'signup' ? 'Already have an account?' :
              authMode === 'forgot-password' ? 'Remember your password?' :
                "Don't have an account?"}
          </span>
        </div>

        <div className="auth-toggle">
          <button type="button" onClick={() => switchMode(authMode === 'signup' ? 'signin' : 'signup')}>
            {authMode === 'signup' ? 'Sign In' : (authMode === 'forgot-password' ? 'Back to Sign In' : 'Sign Up')}
          </button>
        </div>
      </div>
    </div>
  );
}
