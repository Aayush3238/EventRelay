import { useNavigate, useLocation, Link, NavLink } from 'react-router-dom';
import { Webhook, LayoutDashboard, ListOrdered, Activity, KeyRound, LogOut, Home } from 'lucide-react';

const PAGE_TITLES = {
  '/': ['Overview', 'Pipeline health and recent failures at a glance.'],
  '/events': ['Events', 'Every event ingested under your account.'],
  '/deliveries': ['Deliveries', 'Fan-out status and per-attempt audit history.'],
  '/endpoints': ['Endpoints', 'Webhook destinations and their subscriptions.'],
  '/api-keys': ['API Keys', 'Credentials your applications use to submit events.'],
};

// Logged-in layout: dark ops sidebar + sticky header. Each page renders
// inside <Shell> so the nav and page title stay in sync with the route.
export default function Shell({ children }) {
  const nav = useNavigate();
  const { pathname } = useLocation();
  const logout = () => {
    localStorage.removeItem('eventrelay_token');
    nav('/register');
  };
  const [title, subtitle] = PAGE_TITLES[pathname] || PAGE_TITLES['/'];
  const navCls = ({ isActive }) =>
    `flex items-center gap-2.5 rounded-md px-3 py-2 text-[13px] font-medium transition-colors ${
      isActive ? 'bg-orange-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
    }`;
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Dark ops sidebar (Stitch design system: slate-900 rail) */}
      <aside className="fixed inset-y-0 left-0 flex w-60 flex-col bg-slate-900 text-slate-100">
        <div className="flex items-center gap-2.5 border-b border-slate-800 px-5 py-5">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-orange-600">
            <Webhook className="h-4.5 w-4.5 text-white" />
          </span>
          <div>
            <p className="text-[15px] font-semibold tracking-tight">EventRelay</p>
            <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">Ops console</p>
          </div>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          <p className="px-3 pb-2 font-mono text-[10px] uppercase tracking-widest text-slate-500">
            Operations
          </p>
          <Link
            className="flex items-center gap-2.5 rounded-md px-3 py-2 text-[13px] font-medium text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100"
            to="/"
          >
            <Home className="h-4 w-4" /> Home page
          </Link>
          <NavLink className={navCls} end to="/dashboard">
            <LayoutDashboard className="h-4 w-4" /> Overview
          </NavLink>
          <NavLink className={navCls} to="/events">
            <ListOrdered className="h-4 w-4" /> Events
          </NavLink>
          <NavLink className={navCls} to="/deliveries">
            <Activity className="h-4 w-4" /> Deliveries
          </NavLink>
          <NavLink className={navCls} to="/endpoints">
            <Webhook className="h-4 w-4" /> Endpoints
          </NavLink>
          <NavLink className={navCls} to="/api-keys">
            <KeyRound className="h-4 w-4" /> API Keys
          </NavLink>
        </nav>
        <div className="border-t border-slate-800 px-5 py-4">
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-slate-500">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> At-least-once delivery
          </p>
          <button
            onClick={logout}
            className="mt-3 flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-[13px] font-medium text-slate-400 hover:bg-slate-800 hover:text-slate-100"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </aside>
      <div className="ml-60">
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
          <div className="mx-auto max-w-[1600px] px-8 py-4">
            <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
            <p className="text-[13px] text-slate-500">{subtitle}</p>
          </div>
        </header>
        <main className="mx-auto max-w-[1600px] px-8 py-6">{children}</main>
      </div>
    </div>
  );
}
