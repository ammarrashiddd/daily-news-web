import { DotIcon, PaperPlaneIcon } from "@phosphor-icons/react";

export default function Iklan() {
  return (
    <div className="w-full mx-auto">
      {/* Banner Container */}
      <div className="relative overflow-hidden bg-[#00CE9B] text-white rounded-32px p-10 md:p-16 min-h-480px rounded-2xl">
        {/* Background Decorative Line (Placeholder) */}
        <div className="absolute top-0 right-0 left-0 bottom-0 pointer-events-none opacity-20 z-0">
          <svg viewBox="0 0 1440 320" className="w-full h-full">
            <path
              fill="white"
              fillOpacity="1"
              d="M0,288L48,272C96,256,192,224,288,197.3C384,171,480,149,576,165.3C672,181,768,235,864,250.7C960,267,1056,245,1152,213.3C1248,181,1344,139,1392,117.3L1440,96L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
            ></path>
          </svg>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 relative z-10">
          {/* Kolom Kiri: Teks & Ikon Pesawat */}
          <div className="space-y-6 relative">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
              Petualangan <br />
              Edukatif bersama <br />
              Malang Mbois <br />
              City Tour!
            </h1>
            <p className="text-white/80 text-base md:text-lg max-w-xl">
              Tingkatkan wawasan putra-putri Anda melalui pengalaman seru
              menjelajahi Malang Raya yang kaya akan sejarah & kebudayaan.
            </p>

            {/* Ikon Pesawat Kertas (Lucide React) */}
            <div className="absolute -top-10 -right-16 md:-right-24 rotate-[-30deg] opacity-60">
              <PaperPlaneIcon
                size={100}
                strokeWidth={0.7}
                className="text-white"
              />
            </div>
          </div>

          {/* Kolom Kanan: Kolase Gambar */}
          <div className="relative flex items-center justify-center lg:justify-end h-full">
            {/* Gambar 1: Muslum Brawijaya (Belakang Kiri) */}
            <div className="absolute -left-12 top-0 rotate-[-10deg] w-48 h-36 md:w-60 md:h-44 bg-gray-100 rounded-xl overflow-hidden border-8 border-white shadow-xl z-20">
              <img
                src="https://images.unsplash.com/photo-1541976844346-f18aeac57b06?w=400&q=80"
                alt="Museum"
                className="w-full h-full object-cover"
              />
              <label className="absolute bottom-0 left-0 right-0 bg-white text-gray-800 font-semibold text-xs rounded-full shadow-md tracking-wider">
                Museum
              </label>
            </div>

            {/* Gambar 2: Kebun Binatang (Belakang Kanan, Tumpang Tindih) */}
            <div className="absolute left-1/2 -translate-x-1/4 top-1/2 -translate-y-2/3 rotate-[8deg] w-48 h-36 md:w-60 md:h-44 bg-gray-100 rounded-xl overflow-hidden border-8 border-white shadow-2xl z-10 opacity-70">
              <img
                src="https://images.unsplash.com/photo-1541976844346-f18aeac57b06?w=400&q=80"
                alt="Kebun Binatang"
                className="w-full h-full object-cover"
              />
              <label className="absolute bottom-0 left-0 right-0 bg-white text-gray-800 font-semibold text-xs rounded-full shadow-md tracking-wider">
                Kebun Binatang
              </label>
            </div>

            {/* Gambar 3: Kayoetangan (Paling Depan) */}
            <div className="relative mt-24 rotate-2deg w-52 h-40 md:w-64 md:h-48 bg-gray-100 rounded-2xl overflow-hidden border-8 border-white shadow-2xl z-30">
              <img
                src="https://images.unsplash.com/photo-1541976844346-f18aeac57b06?w=400&q=80"
                alt="Kayoetangan"
                className="w-full h-full object-cover"
              />
              <label className="absolute bottom-0 left-0 right-0 bg-white text-gray-800 font-semibold text-xs rounded-full shadow-md tracking-wider">
                Kayoetangan
              </label>
            </div>

            {/* Aksesoris Kecil (Bintang Kuning) */}
            <div className="absolute bottom-10 right-1/4 w-3 h-3 bg-[#FFC107] rounded-full z-40"></div>
          </div>
        </div>
      </div>

      {/* Pagination Indicators */}
      <div className="flex justify-center items-center gap-2.5 mt-10">
        <DotIcon size={32} />
        <DotIcon />
        <DotIcon />
      </div>
    </div>
  );
}
