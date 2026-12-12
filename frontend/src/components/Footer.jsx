import { Bus } from 'lucide-react';

function Footer() {
  return (
    <footer className="site-footer no-print mt-auto border-t border-slate-200">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-7 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5 font-bold text-slate-700">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-800 text-white">
            <Bus className="h-4 w-4" />
          </span>
          <span>BusBooking <span className="font-normal text-slate-500">· Travel made lighter</span></span>
        </div>
        <p>Secure reservations · Instant e-tickets · Sandbox payments</p>
      </div>
    </footer>
  );
}

export default Footer;

