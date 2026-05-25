import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: '◦' },
  { to: '/board', label: 'Kanban Board', icon: '▤' },
];

export function Sidebar({ open, onClose }: { open?: boolean; onClose?: () => void }) {
  const { user, signOut } = useAuth();

  return (
    <>
      {open && <div className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden" onClick={onClose} />}
      <aside
        className={`fixed inset-y-0 left-0 z-50 p-3 transition-transform duration-300 lg:static lg:translate-x-0 lg:p-6 ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex h-full w-72 max-w-[calc(100vw-1.5rem)] flex-col rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
          <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-sm font-bold text-white shadow-lg shadow-brand-600/20">
              TF
            </div>
            <div>
              <p className="text-base font-bold tracking-tight text-slate-900">TaskFlow</p>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">Workspace</p>
            </div>
          </div>
          <nav className="flex-1 space-y-2 p-4">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-brand-50 text-brand-700 ring-1 ring-brand-100'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`
                }
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-base">{l.icon}</span>
                {l.label}
              </NavLink>
            ))}
          </nav>
          {user && (
            <div className="border-t border-slate-200 p-4">
              <div className="mb-4 rounded-2xl bg-slate-50 px-4 py-3">
                <p className="truncate text-sm font-semibold text-slate-900">{user.email}</p>
                <p className="truncate text-xs text-slate-500">{user.name}</p>
              </div>
              <Button variant="outline" fullWidth onClick={() => signOut()}>
                Sign out
              </Button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
