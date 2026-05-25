import { useState, type ReactNode } from 'react';
import { Sidebar } from './Sidebar';

export function AppLayout({
  title,
  subtitle,
  actions,
  children,
}: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-transparent text-slate-900">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 px-3 pt-3 sm:px-4 lg:px-8 lg:pt-6">
          <div className="flex min-h-[4.5rem] flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-4 shadow-sm shadow-slate-200/50 backdrop-blur sm:px-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="rounded-xl border border-slate-200 bg-slate-50 p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 lg:hidden"
                onClick={() => setMenuOpen(true)}
              >
                ☰
              </button>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">{title}</h1>
                {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
              </div>
            </div>
            {actions && <div className="flex flex-wrap items-center gap-2 sm:gap-3">{actions}</div>}
          </div>
        </header>
        <main className="flex-1 overflow-auto px-3 pb-4 pt-4 sm:px-4 lg:px-8 lg:pb-8 lg:pt-6">{children}</main>
      </div>
    </div>
  );
}
