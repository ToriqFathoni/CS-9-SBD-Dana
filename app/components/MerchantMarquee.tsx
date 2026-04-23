const merchantLogos = [
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/8/86/Alfamart_logo.svg",
    alt: "Alfamart",
    className: "h-10",
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
    alt: "Netflix",
    className: "h-7",
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/4/4d/Lazada_%282019%29.svg",
    alt: "Lazada",
    className: "h-8",
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/2/26/Spotify_logo_with_text.svg",
    alt: "Spotify",
    className: "h-8",
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/9/91/KFC_Logo.svg",
    alt: "KFC",
    className: "h-10",
  },
  {
    src: "/Grab_Logo.png",
    alt: "Grab",
    className: "h-10",
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/3/36/McDonald%27s_Golden_Arches.svg",
    alt: "McDonald's",
    className: "h-10",
  },
];

export function MerchantMarquee() {
  return (
    <div className="reveal overflow-hidden border-y border-slate-200 bg-white py-10">
      <div className="mx-auto mb-6 max-w-7xl px-6 lg:px-8">
        <p className="text-center text-sm font-bold tracking-widest text-slate-400 uppercase">
          Dapat Digunakan Di Jutaan Merchant
        </p>
      </div>

      <div className="relative flex w-full overflow-hidden bg-white">
        <div className="animate-marquee hover:[animation-play-state:paused] flex w-max items-center">
          {[0, 1].map((group) => (
            <div key={group} className="flex items-center gap-10 px-8 py-2">
              {merchantLogos.map((logo) => (
                <div
                  key={`${group}-${logo.alt}`}
                  className="flex h-12 w-36 shrink-0 items-center justify-center px-2 md:w-40"
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className={`${logo.className} max-h-full w-full max-w-full shrink-0 cursor-pointer object-contain transition-transform duration-300 hover:scale-105`}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
