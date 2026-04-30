const services = [
  {
    // Tambahkan kurung kurawal pembuka di sini
    title: "Premium Body Wrap",
    area: "Jakarta & Depok",
    desc: "Transformasi warna total dengan finishing matte, satin, atau gloss dari material ternama.",
  },
  {
    // Dan di sini
    title: "Paint Protection Film",
    area: "Kemanggisan & Sekitarnya",
    desc: "Proteksi ultra-bening yang menyembuhkan diri sendiri dari goresan dan kerikil jalanan.",
  },
  {
    // Dan di sini
    title: "On-Site Service",
    area: "Jabodetabek",
    desc: "Layanan profesional yang datang langsung ke garasi Anda. Efisiensi tanpa kompromi kualitas.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-zinc-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
          <h2 className="text-4xl md:text-5xl font-black text-white uppercase italic tracking-tighter">
            Layanan <br /> <span className="text-red-600">Profesional</span>
          </h2>
          <p className="text-zinc-500 max-w-sm text-right">
            Dikerjakan oleh tenaga ahli berpengalaman sejak 2016 dengan standar
            industri tertinggi.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-1">
          {services.map((s, i) => (
            <div
              key={i}
              className="group p-10 bg-zinc-950 border border-zinc-900 transition-all duration-500 hover:bg-zinc-800/50"
            >
              <p className="text-red-600 font-bold text-xs tracking-widest uppercase mb-4">
                {s.area}
              </p>
              <h3 className="text-2xl font-bold text-white mb-6 group-hover:translate-x-2 transition-transform duration-300 italic uppercase">
                {s.title}
              </h3>
              <p className="text-zinc-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
