import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Bus, Calendar, Clock, MapPin, Search, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { apiRequest } from '../api/api';
import StatusBadge from '../components/StatusBadge';

function HomePage({ user }) {
  const navigate = useNavigate();
  const [cities, setCities] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [journeyDate, setJourneyDate] = useState('');
  const [busType, setBusType] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      setError('');
      const [citiesRes, routesRes, schedulesRes] = await Promise.all([
        apiRequest('/routes/cities'),
        apiRequest('/routes'),
        apiRequest('/schedules')
      ]);
      setCities(citiesRes.allCities || []);
      setRoutes(routesRes.routes || []);
      setSchedules(schedulesRes.schedules || []);
    } catch (err) {
      setError(err.message || 'Unable to load bus schedules');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInitialData();
  }, []);

  const handleSearch = async (e) => {
    if (e) e.preventDefault();
    try {
      setLoading(true);
      setError('');
      const params = new URLSearchParams();
      if (source.trim()) params.append('source', source.trim());
      if (destination.trim()) params.append('destination', destination.trim());
      if (journeyDate) params.append('date', journeyDate);
      if (busType) params.append('busType', busType);
      const data = await apiRequest(`/schedules?${params.toString()}`);
      setSchedules(data.schedules || []);
    } catch (err) {
      setError(err.message || 'Failed to search buses');
    } finally {
      setLoading(false);
    }
  };

  const handleResetFilters = async () => {
    setSource('');
    setDestination('');
    setJourneyDate('');
    setBusType('');
    try {
      setLoading(true);
      setError('');
      const data = await apiRequest('/schedules');
      setSchedules(data.schedules || []);
    } catch (err) {
      setError(err.message || 'Unable to reset search');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickRoute = async (route) => {
    setSource(route.source);
    setDestination(route.destination);
    try {
      setLoading(true);
      setError('');
      const params = new URLSearchParams({ source: route.source, destination: route.destination });
      if (journeyDate) params.append('date', journeyDate);
      const data = await apiRequest(`/schedules?${params.toString()}`);
      setSchedules(data.schedules || []);
    } catch (err) {
      setError(err.message || 'Unable to load this route');
    } finally {
      setLoading(false);
    }
  };

  const handleBookClick = (scheduleId) => {
    if (!user) {
      navigate('/login/passenger', { state: { redirectTo: `/book/${scheduleId}` } });
      return;
    }
    navigate(`/book/${scheduleId}`);
  };

  return (
    <div className="pb-12">
      <section className="relative overflow-hidden bg-[#102e2a] text-white">
        <div className="pointer-events-none absolute -right-32 -top-40 h-[34rem] w-[34rem] rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-8 -top-16 h-[24rem] w-[24rem] rounded-full border border-white/10" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-48 w-1/2 bg-gradient-to-tr from-teal-500/10 to-transparent blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-24 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-32 lg:pt-20">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-200/20 bg-teal-200/10 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-teal-100">
              <Sparkles className="h-3.5 w-3.5" /> Your next stop starts here
            </span>
            <h1 className="mt-6 max-w-xl text-4xl font-extrabold leading-[1.05] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
              Make the journey <span className="text-teal-300">part of it.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-teal-50/75 sm:text-lg">
              Find a seat, settle in, and let the road take you somewhere new. Compare routes and book your next ride in minutes.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-semibold text-teal-50/80">
              <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-teal-300" /> Secure checkout</span>
              <span className="inline-flex items-center gap-2"><Bus className="h-4 w-4 text-teal-300" /> Choose your seat</span>
              <span className="inline-flex items-center gap-2"><Sparkles className="h-4 w-4 text-teal-300" /> Instant e-ticket</span>
            </div>
          </div>

          <div className="relative mx-auto hidden w-full max-w-[31rem] lg:block">
            <div className="absolute -inset-7 rounded-[2.5rem] bg-teal-300/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.07] p-7 shadow-2xl backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-200">Take the scenic route</p>
                  <p className="mt-2 text-2xl font-bold tracking-tight">A better way to get there.</p>
                </div>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-300 text-teal-950">
                  <Bus className="h-6 w-6" />
                </span>
              </div>
              <div className="mt-9 rounded-2xl bg-[#f7faf8] p-5 text-slate-800">
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-center gap-1">
                    <span className="h-3 w-3 rounded-full border-[3px] border-teal-600 bg-white" />
                    <span className="h-10 border-l-2 border-dashed border-teal-200" />
                    <span className="h-3 w-3 rounded-full bg-teal-600 ring-4 ring-teal-100" />
                  </div>
                  <div className="flex-1 space-y-5">
                    <div className="flex items-center justify-between">
                      <div><p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">From</p><p className="mt-1 text-lg font-extrabold">Your city</p></div>
                      <span className="rounded-full bg-teal-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-teal-800">Comfort ride</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div><p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">To</p><p className="mt-1 text-lg font-extrabold">Somewhere new</p></div>
                      <ArrowRight className="h-5 w-5 text-teal-700" />
                    </div>
                  </div>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> Your time, your seat</span>
                  <span className="font-bold text-teal-800">Ready when you are</span>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 h-16 w-16 rounded-full border border-teal-100/20" />
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-14 max-w-7xl px-4 sm:px-6 lg:-mt-[4.5rem] lg:px-8">
        <form onSubmit={handleSearch} className="rounded-[1.75rem] border border-white bg-white p-4 shadow-[0_24px_70px_rgba(16,46,42,0.16)] sm:p-6 lg:p-7">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal-700">Plan your ride</p>
              <h2 className="mt-1 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">Where are you headed?</h2>
            </div>
            <span className="hidden text-xs font-medium text-slate-400 sm:block">Good journeys begin with a search</span>
          </div>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-[1fr_1fr_0.85fr_0.9fr_auto]">
            <label className="block">
              <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.13em] text-slate-500">Leaving from</span>
              <span className="relative block">
                <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-teal-700" />
                <input type="text" list="city-options" value={source} onChange={(e) => setSource(e.target.value)} placeholder="Choose a city" className="w-full border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm font-medium placeholder:text-slate-400 focus:bg-white" />
              </span>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.13em] text-slate-500">Going to</span>
              <span className="relative block">
                <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-teal-700" />
                <input type="text" list="city-options" value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="Choose a destination" className="w-full border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm font-medium placeholder:text-slate-400 focus:bg-white" />
              </span>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.13em] text-slate-500">Travel date</span>
              <span className="relative block">
                <Calendar className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-teal-700" />
                <input type="date" value={journeyDate} onChange={(e) => setJourneyDate(e.target.value)} className="w-full border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm font-medium focus:bg-white" />
              </span>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.13em] text-slate-500">Coach type</span>
              <select value={busType} onChange={(e) => setBusType(e.target.value)} className="w-full border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm font-medium focus:bg-white">
                <option value="">All coaches</option>
                <option value="AC Sleeper">AC Sleeper</option>
                <option value="Luxury Volvo">Luxury Volvo</option>
                <option value="AC Seater">AC Seater</option>
                <option value="Non-AC Seater">Non-AC Seater</option>
                <option value="Mini Bus">Mini Bus</option>
              </select>
            </label>
            <div className="flex items-end gap-2 md:col-span-2 lg:col-span-1">
              <button type="submit" className="flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 text-sm font-bold text-white shadow-lg shadow-teal-900/15 hover:bg-teal-800">
                <Search className="h-4 w-4" /> Search
              </button>
              <button type="button" onClick={handleResetFilters} className="min-h-[46px] rounded-xl border border-slate-200 px-3 text-xs font-bold text-slate-600 hover:bg-slate-50">
                Reset
              </button>
            </div>
            <datalist id="city-options">
              {cities.map((city) => <option key={city} value={city} />)}
            </datalist>
          </div>
          {routes.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
              <span className="mr-1 text-[10px] font-bold uppercase tracking-[0.13em] text-slate-400">Popular routes</span>
              {routes.slice(0, 4).map((route) => (
                <button key={route._id} type="button" onClick={() => handleQuickRoute(route)} className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600 ring-1 ring-slate-200 hover:bg-teal-50 hover:text-teal-800 hover:ring-teal-200">
                  {route.source}<ArrowRight className="h-3 w-3 text-teal-600" />{route.destination}
                </button>
              ))}
            </div>
          )}
        </form>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-6 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal-700">Find your seat</p>
            <h2 className="page-heading mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">Trips worth taking</h2>
            <p className="mt-1 text-sm text-slate-500">
              {loading ? 'Finding available trips...' : `${schedules.length} trip${schedules.length === 1 ? '' : 's'} available for your next journey`}
            </p>
          </div>
          <span className="rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-500 shadow-sm">
            Live availability
          </span>
        </div>

        {error && <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</div>}

        {loading ? (
          <div className="grid gap-4">{[1, 2, 3].map((item) => <div key={item} className="h-44 animate-pulse rounded-3xl bg-white shadow-sm" />)}</div>
        ) : schedules.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center shadow-sm">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700"><Bus className="h-7 w-7" /></span>
            <h3 className="mt-4 text-lg font-extrabold text-slate-900">No trips found this time</h3>
            <p className="mt-1 text-sm text-slate-500">Try another date or clear your filters to explore all routes.</p>
            <button type="button" onClick={handleResetFilters} className="mt-5 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-800">Show all trips</button>
          </div>
        ) : (
          <div className="grid gap-4">
            {schedules.map((sched) => {
              const isSoldOut = sched.availableSeats <= 0;
              return (
                <article key={sched._id} className="group rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_8px_30px_rgba(23,43,42,0.04)] transition hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-[0_18px_40px_rgba(23,43,42,0.09)] sm:p-6">
                  <div className="grid gap-5 lg:grid-cols-[minmax(12rem,0.85fr)_minmax(19rem,1.35fr)_auto] lg:items-center">
                    <div>
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <span className="rounded-lg bg-teal-50 px-2.5 py-1 text-[11px] font-extrabold tracking-wide text-teal-800">{sched.bus?.busNumber}</span>
                        <StatusBadge status={sched.tripStatus} />
                      </div>
                      <h3 className="text-lg font-extrabold tracking-tight text-slate-900">{sched.bus?.busName}</h3>
                      <p className="mt-0.5 text-xs font-medium text-slate-500">{sched.bus?.busType} <span className="mx-1 text-slate-300">/</span> {sched.route?.routeName}</p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {(sched.bus?.amenities || []).slice(0, 3).map((amenity) => (
                          <span key={amenity} className="rounded-md bg-slate-50 px-2 py-1 text-[10px] font-medium text-slate-500 ring-1 ring-slate-100">{amenity}</span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#f7faf8] px-4 py-4 sm:px-5">
                      <div className="min-w-0">
                        <p className="text-xl font-extrabold tracking-tight text-slate-900">{sched.departureTime}</p>
                        <p className="mt-1 truncate text-sm font-bold text-slate-700">{sched.route?.source}</p>
                        <p className="mt-1 text-[11px] text-slate-400">{sched.journeyDate}</p>
                      </div>
                      <div className="flex min-w-[6.5rem] flex-col items-center text-center">
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500"><Clock className="h-3 w-3" />{sched.route?.duration}</span>
                        <div className="my-2 flex w-full items-center">
                          <span className="h-2 w-2 rounded-full bg-teal-600 ring-4 ring-teal-100" />
                          <span className="h-px flex-1 border-t border-dashed border-teal-300" />
                          <ArrowRight className="h-3.5 w-3.5 text-teal-600" />
                        </div>
                        <span className="text-[10px] font-medium text-slate-400">{sched.route?.distanceKm} km</span>
                      </div>
                      <div className="min-w-0 text-right">
                        <p className="text-xl font-extrabold tracking-tight text-slate-900">{sched.arrivalTime}</p>
                        <p className="mt-1 truncate text-sm font-bold text-slate-700">{sched.route?.destination}</p>
                        <p className="mt-1 truncate text-[11px] text-slate-400">{sched.driver?.user?.name || 'Assigned driver'}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-4 lg:min-w-[9.5rem] lg:flex-col lg:items-end lg:border-0 lg:pt-0">
                      <div className="lg:text-right">
                        <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">Starting at</p>
                        <p className="mt-0.5 text-2xl font-extrabold tracking-tight text-teal-800">${sched.fare}</p>
                        <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 lg:justify-end">
                          <Users className="h-3.5 w-3.5 text-teal-700" /> {sched.availableSeats} seats left
                        </p>
                      </div>
                      <button type="button" disabled={isSoldOut} onClick={() => handleBookClick(sched._id)} className={`rounded-xl px-4 py-2.5 text-xs font-bold transition ${isSoldOut ? 'cursor-not-allowed bg-slate-100 text-slate-400' : 'bg-teal-700 text-white shadow-md shadow-teal-900/10 hover:bg-teal-800 group-hover:shadow-lg'}`}>
                        {isSoldOut ? 'Sold out' : 'Choose seats'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

export default HomePage;
