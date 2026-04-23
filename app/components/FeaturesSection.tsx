import { GameController, Lightning, QrCode } from "@phosphor-icons/react";
import { Drop } from "@phosphor-icons/react";

export function FeaturesSection() {
  return (
    <section id="fitur" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="reveal mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-3 text-sm font-bold tracking-widest text-brand-blue uppercase">
            Kenapa Pakai DANA?
          </h2>
          <h3 className="text-3xl font-extrabold text-slate-900 md:text-5xl">
            Urusan uang jadi
            <br />
            lebih gampang.
          </h3>
        </div>

        <div className="grid auto-rows-[250px] grid-cols-1 gap-6 md:grid-cols-3">
          {/* Transfer Feature */}
          <div className="bento-card reveal relative col-span-1 flex flex-col justify-end overflow-hidden rounded-3xl bg-brand-blue p-8 text-white md:col-span-2">
            <div className="absolute top-0 right-0 p-8">
              <svg
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="text-white/20"
              >
                <path d="M3 13h6v6H3z" />
                <path d="M15 5h6v6h-6z" />
              </svg>
            </div>
            <div className="absolute -right-10 -bottom-10 h-64 w-64 rounded-full bg-white/10 blur-2xl" />

            <div className="relative z-10 w-full md:w-2/3">
              <div className="mb-4 inline-block rounded-lg bg-white/20 px-3 py-1 text-xs font-bold backdrop-blur-sm">
                Gratis 10x / Bulan
              </div>
              <h4 className="mb-2 text-2xl font-bold md:text-3xl">
                Transfer ke Bank Mana Aja
              </h4>
              <p className="text-blue-100">
                Bebas biaya admin transfer ke bank apapun, uang langsung masuk
                ke rekening tujuan dalam detik itu juga.
              </p>
            </div>
          </div>

          {/* QRIS Feature */}
          <div className="bento-card reveal relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-brand-accent">
              <QrCode size={34} weight="fill" />
            </div>
            <h4 className="mb-2 text-xl font-bold text-slate-900">Scan QRIS</h4>
            <p className="text-sm text-slate-500">
              Bayar jajan atau belanja di semua merchant secara instan.
            </p>
          </div>

          {/* Save Card Feature */}
          <div className="bento-card reveal relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white p-8">
            <div>
              <h4 className="mb-2 text-xl font-bold text-slate-900">
                Simpan Kartu Bank
              </h4>
              <p className="text-sm text-slate-500">
                Simpan kartu debit/kredit di DANA dengan aman.
              </p>
            </div>

            <div className="relative mt-4 flex -space-x-3">
              <div className="relative z-20 flex h-10 w-16 cursor-pointer items-center justify-center rounded border border-slate-200 bg-white p-1.5 shadow-sm transition-transform hover:-translate-y-1">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg"
                  alt="Mastercard"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="relative z-10 flex h-10 w-16 cursor-pointer items-center justify-center rounded border border-slate-200 bg-white p-1 shadow-sm transition-transform hover:z-30 hover:-translate-y-1">
                <img
                  src="/visa.png"
                  alt="Visa"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          </div>

          {/* Bills Feature */}
          <div className="bento-card reveal relative col-span-1 flex items-center overflow-hidden rounded-3xl bg-brand-blue p-8 md:col-span-2">
            <div className="absolute top-0 right-0 h-full w-1/2 bg-linear-to-l from-white/10 to-transparent" />
            <div className="relative z-10 flex w-full flex-col justify-between gap-8 md:flex-row md:items-center">
              <div className="md:w-3/5">
                <h4 className="mb-2 text-2xl font-bold text-white">
                  Bayar Semua Tagihan
                </h4>
                <p className="text-sm text-blue-100">
                  Selesaikan semua rutinitas pembayaran bulananmu di satu
                  aplikasi tanpa repot keluar rumah.
                </p>
              </div>

              <div className="flex gap-4 md:gap-6">
                <div className="group flex cursor-pointer flex-col items-center gap-2">
                  <div className="flex h-14 w-14 transform items-center justify-center rounded-[1.25rem] border border-white/10 bg-brand-dark text-white shadow-sm transition-all group-hover:-translate-y-1">
                    <Lightning size={28} weight="fill" />
                  </div>
                  <span className="text-[11px] font-bold text-white">
                    Listrik
                  </span>
                </div>
                <div className="group flex cursor-pointer flex-col items-center gap-2">
                  <div className="flex h-14 w-14 transform items-center justify-center rounded-[1.25rem] bg-white text-brand-blue shadow-sm transition-all group-hover:-translate-y-1">
                    <Drop size={28} weight="fill" />
                  </div>
                  <span className="text-[11px] font-bold text-white">Air</span>
                </div>
                <div className="group flex cursor-pointer flex-col items-center gap-2">
                  <div className="flex h-14 w-14 transform items-center justify-center rounded-[1.25rem] bg-brand-accent text-white shadow-sm transition-all group-hover:-translate-y-1">
                    <GameController size={28} weight="fill" />
                  </div>
                  <span className="text-[11px] font-bold text-white">
                    Games
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
