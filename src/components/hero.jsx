export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-zinc-950 overflow-hidden">
      {/* Carbon Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <div className="inline-block px-3 py-1 mb-6 border border-red-600/30 bg-red-600/10 rounded-full">
            <span className="text-red-500 text-xs font-bold tracking-widest uppercase">
              Premium Detailing & Wrapping
            </span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white leading-[0.9] uppercase tracking-tighter">
            Refan <span className="text-red-600">Wrapping</span> <br />
            Sticker.
          </h1>
          <p className="mt-8 text-zinc-400 text-lg md:text-xl max-w-2xl leading-relaxed">
            Spesialis proteksi dan estetika kendaraan di Kemanggisan. Kami
            mengkombinasikan presisi teknis dengan material kelas dunia untuk
            hasil yang tak tertandingi.
          </p>

          <div className="mt-12 flex flex-col sm:row gap-5">
            <a
              href="https://wa.me/6281283506431"
              className="group relative px-10 py-5 bg-red-600 overflow-hidden rounded-sm transition-all duration-300 hover:bg-red-700 text-center"
            >
              <span className="relative z-10 text-white font-black uppercase tracking-[0.2em]">
                Konsultasi Sekarang
              </span>
            </a>
            <a
              href="#services"
              className="px-10 py-5 border border-zinc-800 text-white font-bold rounded-sm transition-all hover:bg-white hover:text-black text-center uppercase tracking-widest"
            >
              Layanan Kami
            </a>
          </div>
        </div>
      </div>

      {/* Decorative Red Glow */}
      <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-red-600/20 blur-[120px] rounded-full"></div>
    </section>
  );
}
