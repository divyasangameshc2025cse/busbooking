import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Bus, Compass, LogOut, Menu, Shield, UserCircle, X } from 'lucide-react';

function Navbar({ user, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogoutClick = () => {
    setMenuOpen(false);
    onLogout();
    navigate('/login');
  };

  const dashboardPath = user?.role === 'admin'
    ? '/admin/dashboard'
    : user?.role === 'driver'
      ? '/driver/dashboard'
      : '/passenger/dashboard';

  const dashboardLabel = user?.role === 'admin'
    ? 'Operations'
    : user?.role === 'driver'
      ? 'Driver portal'
      : 'My trips';

  const RoleIcon = user?.role === 'admin' ? Shield : user?.role === 'driver' ? Compass : UserCircle;

  return (
    <nav className="site-nav no-print sticky top-0 z-40 border-b">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[76px] items-center justify-between">
          <Link to="/" className="group flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-700 text-white shadow-lg shadow-teal-900/20 transition group-hover:-rotate-3 group-hover:scale-105">
              <Bus className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-[17px] font-extrabold tracking-tight text-slate-900">BusBooking</span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">Go further, simply</span>
            </span>
          </Link>

          <div className="hidden items-center gap-7 md:flex">
            <Link to="/" className="text-sm font-semibold text-slate-600 hover:text-teal-700">
              Find a trip
            </Link>
            {!user ? (
              <>
                <Link to="/login/driver" className="text-sm font-medium text-slate-500 hover:text-teal-700">
                  Driver
                </Link>
                <Link to="/login/admin" className="text-sm font-medium text-slate-500 hover:text-teal-700">
                  Admin
                </Link>
                <Link
                  to="/login/passenger"
                  className="rounded-full px-3 py-2 text-sm font-bold text-slate-700 hover:bg-white"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-teal-900/15 hover:bg-teal-800"
                >
                  Get started <ArrowRight className="h-4 w-4" />
                </Link>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  to={dashboardPath}
                  className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2.5 text-sm font-bold text-teal-800 ring-1 ring-teal-100 hover:bg-teal-100"
                >
                  <RoleIcon className="h-4 w-4" />
                  {dashboardLabel}
                </Link>
                <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-200 text-sm font-extrabold text-slate-700">
                    {user.name?.charAt(0)?.toUpperCase()}
                  </span>
                  <div className="leading-tight">
                    <p className="max-w-32 truncate text-sm font-bold text-slate-800">{user.name}</p>
                    <p className="text-[11px] capitalize text-slate-500">{user.role}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleLogoutClick}
                    className="rounded-full p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                    aria-label="Log out"
                    title="Log out"
                  >
                    <LogOut className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-xl p-2.5 text-slate-700 hover:bg-white md:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-xl md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            <Link to="/" onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-teal-50">
              Find a trip
            </Link>
            {user ? (
              <>
                <Link to={dashboardPath} onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm font-semibold text-teal-800 hover:bg-teal-50">
                  {dashboardLabel}
                </Link>
                <button type="button" onClick={handleLogoutClick} className="rounded-xl px-4 py-3 text-left text-sm font-semibold text-rose-600 hover:bg-rose-50">
                  Log out ({user.name})
                </button>
              </>
            ) : (
              <>
                <Link to="/login/passenger" onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-teal-50">
                  Passenger sign in
                </Link>
                <Link to="/login/driver" onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-teal-50">
                  Driver portal
                </Link>
                <Link to="/login/admin" onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-teal-50">
                  Admin portal
                </Link>
                <Link to="/register" onClick={() => setMenuOpen(false)} className="mt-2 rounded-xl bg-teal-700 px-4 py-3 text-center text-sm font-bold text-white">
                  Create passenger account
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
