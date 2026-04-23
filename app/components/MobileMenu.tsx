import { X } from "@phosphor-icons/react";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  return (
    <div
      className={`fixed inset-0 z-40 flex flex-col items-center justify-center space-y-8 bg-white transition-opacity duration-300 ${
        isOpen ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-2 text-slate-800"
        aria-label="Tutup menu"
      >
        <X size={34} weight="regular" />
      </button>
      <a
        href="#fitur"
        onClick={onClose}
        className="text-2xl font-bold text-slate-800"
      >
        Fitur Utama
      </a>
      <a
        href="#keamanan"
        onClick={onClose}
        className="text-2xl font-bold text-slate-800"
      >
        Keamanan
      </a>
      <a
        href="#bisnis"
        onClick={onClose}
        className="text-2xl font-bold text-slate-800"
      >
        DANA Bisnis
      </a>
      <button className="mt-4 w-[80%] max-w-sm rounded-full bg-brand-blue px-8 py-4 text-lg font-bold text-white">
        Download DANA
      </button>
    </div>
  );
}
