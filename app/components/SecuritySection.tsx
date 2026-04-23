import { Check, ShieldCheck } from "@phosphor-icons/react";

export function SecuritySection() {
  return (
    <section id="keamanan" className="relative bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="reveal relative flex flex-col items-center gap-12 overflow-hidden rounded-[2.5rem] border border-blue-100 bg-brand-light p-10 md:flex-row md:p-16">
          <svg
            className="absolute top-0 right-0 h-full text-blue-200 opacity-50"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            width="40%"
          >
            <polygon fill="currentColor" points="100,0 100,100 0,100" />
          </svg>

          <div className="relative z-10 md:w-1/2">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-blue/10 px-3 py-1 text-xs font-bold text-brand-blue">
              <ShieldCheck size={20} weight="fill" /> GARANSI 100% AMAN
            </div>
            <h2 className="mb-6 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
              DANA Protection
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-slate-600">
              Ketenangan pikiran untuk setiap transaksimu. Kami memproteksi data
              dan uang Anda dengan keamanan berlapis tingkat bank internasional.
              Jika ada transaksi tidak sah, uang Anda kami ganti 100%.
            </p>

            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-blue text-white">
                  <Check size={14} weight="bold" />
                </div>
                <span className="font-semibold text-slate-800">
                  Verifikasi PIN & Face Login
                </span>
              </li>
              <li className="flex items-center gap-3">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-blue text-white">
                  <Check size={14} weight="bold" />
                </div>
                <span className="font-semibold text-slate-800">
                  Sistem Keamanan Tersertifikasi ISO
                </span>
              </li>
              <li className="flex items-center gap-3">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-blue text-white">
                  <Check size={14} weight="bold" />
                </div>
                <span className="font-semibold text-slate-800">
                  Pengawasan langsung oleh Bank Indonesia
                </span>
              </li>
            </ul>
          </div>

          <div className="relative z-10 flex justify-center md:w-1/2">
            <div className="relative flex h-64 w-64 items-center justify-center rounded-full border-8 border-brand-light bg-white shadow-2xl">
              <div
                className="absolute inset-0 animate-ping rounded-full border border-brand-blue/20"
                style={{ animationDuration: "3s" }}
              />
              <ShieldCheck
                size={150}
                weight="fill"
                className="text-brand-blue drop-shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
