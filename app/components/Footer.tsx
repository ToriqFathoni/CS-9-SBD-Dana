import {
  EnvelopeSimple,
  FacebookLogo,
  InstagramLogo,
  Phone,
  TwitterLogo,
} from "@phosphor-icons/react";

export function Footer() {
  return (
    <footer id="bisnis" className="bg-brand-blue pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Branding */}
          <div className="-mt-7">
            <div className="mb-0 h-22 w-auto cursor-pointer">
              <img
                src="/dananobg.png.png"
                alt="DANA Logo"
                className="h-full w-auto object-contain"
              />
            </div>
            <p className="mb-6 text-sm leading-relaxed text-blue-100">
              Dompet digital terbaik di Indonesia yang didesain untuk
              merevolusi kemudahan transaksimu sehari-hari.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white hover:text-brand-blue"
              >
                <InstagramLogo size={20} weight="fill" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white hover:text-brand-blue"
              >
                <TwitterLogo size={20} weight="fill" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white hover:text-brand-blue"
              >
                <FacebookLogo size={20} weight="fill" />
              </a>
            </div>
          </div>

          {/* Explore Menu */}
          <div>
            <h5 className="mb-6 text-lg font-bold text-white">Jelajahi</h5>
            <ul className="space-y-4 text-sm font-medium text-blue-100">
              <li>
                <a href="#" className="transition hover:text-white">
                  Tentang DANA
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-white">
                  Promo Terbaru
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-white">
                  Pusat Bantuan
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-white">
                  Karir{" "}
                  <span className="ml-2 rounded bg-white px-2 py-0.5 text-[10px] font-bold text-brand-blue">
                    We&apos;re Hiring!
                  </span>
                </a>
              </li>
            </ul>
          </div>

          {/* Information Menu */}
          <div>
            <h5 className="mb-6 text-lg font-bold text-white">Informasi</h5>
            <ul className="space-y-4 text-sm font-medium text-blue-100">
              <li>
                <a href="#" className="transition hover:text-white">
                  Syarat & Ketentuan
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-white">
                  Kebijakan Privasi
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-white">
                  DANA Enterprise
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="mb-6 text-lg font-bold text-white">Hubungi Kami</h5>
            <div className="mb-4 flex items-center gap-3 text-blue-100">
              <EnvelopeSimple size={20} weight="fill" className="text-white" />
              <span className="text-sm">help@dana.id</span>
            </div>
            <div className="flex items-center gap-3 text-blue-100">
              <Phone size={20} weight="fill" className="text-white" />
              <span className="text-sm">1500 445</span>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/20 pt-8">
          <p className="text-center text-xs font-medium text-blue-200">
            &copy; 2026 Toriq Fathoni Dezi <br className="md:hidden" />
          </p>
        </div>
      </div>
    </footer>
  );
}
