import { List } from "@phosphor-icons/react";

interface NavbarProps {
  onMenuToggle: () => void;
}

export function Navbar({ onMenuToggle }: NavbarProps) {
  return (
    <nav className="glass-nav fixed z-50 flex h-20 w-full items-center transition-all duration-300">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 lg:px-8">
        <a href="#" className="flex items-center" aria-label="DANA">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/7/72/Logo_dana_blue.svg"
            alt="DANA Logo"
            className="h-7 w-auto md:h-8"
          />
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#fitur"
            className="text-sm font-semibold text-slate-600 transition-colors hover:text-brand-blue"
          >
            Fitur
          </a>
          <a
            href="#keamanan"
            className="text-sm font-semibold text-slate-600 transition-colors hover:text-brand-blue"
          >
            Keamanan
          </a>
          <a
            href="#bisnis"
            className="text-sm font-semibold text-slate-600 transition-colors hover:text-brand-blue"
          >
            DANA Bisnis
          </a>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden transform rounded-full bg-brand-blue px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-blue/30 transition-all hover:-translate-y-0.5 hover:bg-brand-dark md:flex">
            Download Aplikasi
          </button>
          <button
            onClick={onMenuToggle}
            className="p-2 text-slate-800 md:hidden"
            aria-label="Buka menu"
          >
            <List size={28} weight="regular" />
          </button>
        </div>
      </div>
    </nav>
  );
}
