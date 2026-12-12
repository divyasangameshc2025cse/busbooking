import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { UserCircle, Compass, Shield, LogIn, KeyRound } from 'lucide-react';
import { apiRequest } from '../api/api';

const ROLE_CONFIG = {
  passenger: {
    label: 'Passenger',
    title: 'Passenger Login',
    subtitle: 'Search routes, select seats, pay & manage tickets',
    demoEmail: 'passenger@busbooking.com',
    demoPassword: 'password123',
    icon: UserCircle,
    accent: 'blue'
  },
  driver: {
    label: 'Bus Driver',
    title: 'Driver Portal Login',
    subtitle: 'Manage assigned buses, view passenger manifests & update trip status',
    demoEmail: 'driver1@busbooking.com',
    demoPassword: 'password123',
    icon: Compass,
    accent: 'indigo'
  },
  admin: {
    label: 'Admin',
    title: 'Admin Console Login',
    subtitle: 'Manage buses, routes, schedules, drivers, passengers & payments',
    demoEmail: 'admin@busbooking.com',
    demoPassword: 'password123',
    icon: Shield,
    accent: 'slate'
  }
};

function LoginPage({ defaultRole = 'passenger', onLogin }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [role, setRole] = useState(defaultRole);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setRole(defaultRole);
    setError('');
  }, [defaultRole]);

  const config = ROLE_CONFIG[role] || ROLE_CONFIG.passenger;
  const RoleIcon = config.icon;

  const handleFillDemo = () => {
    setEmail(config.demoEmail);
    setPassword(config.demoPassword);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter both email and password.');
      return;
    }

    try {
      setLoading(true);
      const data = await apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          email: email.trim(),
          password,
          role
        })
      });

      onLogin(data.user, data.token);

      const redirectTo = location.state?.redirectTo;
      if (redirectTo && data.user.role === 'passenger') {
        navigate(redirectTo);
      } else if (data.user.role === 'admin') {
        navigate('/admin/dashboard');
      } else if (data.user.role === 'driver') {
        navigate('/driver/dashboard');
      } else {
        navigate('/passenger/dashboard');
      }
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page flex w-full flex-1 items-center px-4 py-10 sm:px-6">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="hidden max-w-lg lg:block">
          <span className="inline-flex items-center gap-2 rounded-full bg-teal-100 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-teal-900">
            <Shield className="h-3.5 w-3.5" /> Simple, secure travel
          </span>
          <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-[-0.05em] text-slate-900">
            Your next trip is closer than you think.
          </h1>
          <p className="mt-5 max-w-md text-base leading-7 text-slate-600">
            Sign in to pick up where you left off, manage your bookings, and keep every ticket in one place.
          </p>
          <div className="mt-8 flex items-center gap-4 rounded-2xl border border-white/80 bg-white/70 p-4 shadow-sm backdrop-blur">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-800 text-white"><Compass className="h-5 w-5" /></span>
            <div>
              <p className="text-sm font-bold text-slate-800">One account, every journey</p>
              <p className="mt-0.5 text-xs text-slate-500">Book, pay, and keep your e-tickets close.</p>
            </div>
          </div>
        </div>
        <div className="mx-auto w-full max-w-lg">
      <div className="auth-card overflow-hidden rounded-[28px] border border-white bg-white">
        <div className="border-b border-slate-100 bg-slate-50/80 p-3">
          <div className="grid grid-cols-3 gap-2">
            {Object.entries(ROLE_CONFIG).map(([key, item]) => {
              const Icon = item.icon;
              const active = role === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setRole(key);
                    setError('');
                  }}
                  className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-white text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-6 sm:p-9">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <RoleIcon className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">{config.title}</h1>
              <p className="text-xs text-slate-500">{config.subtitle}</p>
            </div>
              </div>
            </div>
          </div>

          {error && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-semibold text-slate-700">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={config.demoEmail}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-semibold text-slate-700">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
            >
              <LogIn className="h-4 w-4" />
              {loading ? 'Signing in...' : `Sign In as ${config.label}`}
            </button>
          </form>

          <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs text-slate-600">
                <p className="font-semibold text-slate-800">Demo {config.label} Account:</p>
                <p>
                  {config.demoEmail} / <span className="font-mono">{config.demoPassword}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={handleFillDemo}
                className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-blue-600 shadow-sm ring-1 ring-slate-200 hover:bg-blue-50"
              >
                <KeyRound className="h-3.5 w-3.5" />
                Fill Demo
              </button>
            </div>
          </div>

          {role === 'passenger' && (
            <p className="mt-5 text-center text-sm text-slate-600">
              New passenger?{' '}
              <Link to="/register" className="font-semibold text-blue-600 hover:underline">
                Create an account
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default LoginPage;

