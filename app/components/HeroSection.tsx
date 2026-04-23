import { AppleLogo, GooglePlayLogo, QrCode } from "@phosphor-icons/react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-48 lg:pb-32">
      <div className="absolute top-0 right-0 z-0 -mt-20 -mr-20 h-150 w-150 rounded-full bg-brand-light opacity-60 blur-3xl" />
      <div className="absolute bottom-0 left-0 z-0 -mb-20 -ml-20 h-100 w-100 rounded-full bg-blue-100 opacity-50 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="reveal">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 shadow-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-brand-blue" />
              <span className="text-sm font-bold tracking-wide text-brand-blue">
                DOMPET DIGITAL ANDALAN
              </span>
            </div>
            <h1 className="mb-6 text-5xl leading-[1.1] font-extrabold tracking-tight text-slate-900 lg:text-7xl">
              Bebas Transaksi <br />
              <span className="bg-linear-to-r from-brand-blue to-blue-400 bg-clip-text text-transparent">
                Tanpa Batas.
              </span>
            </h1>
            <p className="mb-10 max-w-lg text-lg leading-relaxed text-slate-600">
              Mulai dari transfer gratis, simpan kartu bank, hingga bayar
              merchant QRIS. Semua beres dalam satu aplikasi yang dijamin
              aman.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="flex items-center gap-3 rounded-2xl bg-slate-900 px-6 py-3.5 font-semibold text-white transition-all hover:scale-105 hover:bg-slate-800">
                <AppleLogo size={26} weight="fill" />
                <div className="flex flex-col justify-center text-left">
                  <span className="mb-0.5 text-[10px] leading-none opacity-80">
                    Download on the
                  </span>
                  <span className="text-sm leading-none">App Store</span>
                </div>
              </button>
              <button className="flex items-center gap-3 rounded-2xl border-2 border-slate-200 bg-white px-6 py-3.5 font-semibold text-slate-800 transition-all hover:scale-105 hover:border-brand-blue hover:text-brand-blue">
                <GooglePlayLogo size={26} weight="fill" />
                <div className="flex flex-col justify-center text-left">
                  <span className="mb-0.5 text-[10px] leading-none opacity-80">
                    GET IT ON
                  </span>
                  <span className="text-sm leading-none">Google Play</span>
                </div>
              </button>
            </div>
          </div>

          <div className="reveal relative flex h-150 items-center justify-center">
            <div className="absolute inset-0 scale-90 rounded-full bg-linear-to-br from-brand-blue/10 to-transparent" />

            <div className="animate-float relative z-10 h-145 w-70">
              <div className="absolute inset-0 overflow-hidden rounded-[2.5rem] border-12 border-slate-900 bg-slate-50 shadow-2xl">
                <div className="absolute top-0 left-1/2 z-30 flex h-6 w-32 -translate-x-1/2 items-end justify-center rounded-b-2xl bg-slate-900 pb-1.5 shadow-sm">
                  <div className="h-1.5 w-12 rounded-full bg-slate-800" />
                </div>

                <div className="relative z-10 h-full w-full overflow-hidden rounded-[1.8rem] bg-slate-100">
                  <img
                    src="/DANAAAAA.jpeg"
                    alt="DANA App Screenshot"
                    className="h-full w-full object-cover object-top"
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src =
                        "https://placehold.co/300x600/118EEA/white?text=Masukkan+Screenshot+Disini";
                    }}
                  />
                </div>
              </div>

              <div className="absolute right-full bottom-8 z-40 mr-4 flex w-56 cursor-pointer items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-xl shadow-brand-blue/10 transition-transform hover:-translate-y-1 md:bottom-20 md:mr-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-500">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <circle cx="12" cy="12" r="10" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold whitespace-nowrap text-slate-800">
                    Kirim ke Supriyanto
                  </p>
                  <p className="mt-0.5 text-[10px] whitespace-nowrap text-slate-500">
                    Berhasil • Bebas Admin
                  </p>
                </div>
              </div>

              <div className="absolute top-24 left-full z-40 ml-4 flex w-56 cursor-pointer items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-xl shadow-brand-accent/10 transition-transform hover:-translate-y-1 md:top-1/3 md:ml-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-50 text-brand-accent">
                  <QrCode size={22} weight="fill" />
                </div>
                <div>
                  <p className="text-xs font-bold whitespace-nowrap text-slate-800">Jajan Kopi</p>
                  <p className="mt-0.5 text-[10px] whitespace-nowrap text-slate-500">
                    Scan QRIS
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
