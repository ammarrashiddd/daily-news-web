import {
  FacebookLogoIcon,
  InstagramLogoIcon,
  PaperPlaneTiltIcon,
  YoutubeLogoIcon,
} from "@phosphor-icons/react";

export default function Footer() {
  return (
    <>
      <footer className="bg-[#2D3E50] text-white py-16 px-6 font-sans">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            {/* Bagian Kiri: Logo & Sosmed (Span 4 kolom) */}
            <div className="md:col-span-4 space-y-8">
              <div className="flex items-center gap-3">
                {/* Logo Custom (Bentuk Simpul) */}
                <div className="relative w-12 h-12">
                  <svg
                    viewBox="0 0 44 44"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-full"
                  >
                    <path
                      d="M22 2C10.9543 2 2 10.9543 2 22C2 33.0457 10.9543 42 22 42C33.0457 42 42 33.0457 42 22"
                      stroke="white"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M12 12L32 32M32 12L12 32"
                      stroke="white"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <span className="text-3xl font-bold tracking-tight">
                  Berita Kini
                </span>
              </div>

              <p className="text-gray-400 text-sm">
                © 2023 Berita Kini. All Rights Reserved.
              </p>

              <div className="space-y-4">
                <h4 className="text-lg font-semibold">Ikuti Kami</h4>
                <div className="flex gap-3">
                  <YoutubeLogoIcon size={32} />
                  <InstagramLogoIcon size={32} />
                  <FacebookLogoIcon size={32} />
                </div>
              </div>
            </div>

            {/* Bagian Tengah: Navigasi (Span 5 kolom) */}
            <div className="md:col-span-5 grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-xl font-semibold mb-6">Telusuri</h4>
                <ul className="space-y-4 text-gray-300">
                  <button>Beranda</button>
                  <button>Kesehatan</button>
                  <button>Otomotif</button>
                  <button>Politik</button>
                  <button>Olahraga</button>
                  <button>Nasional</button>
                  <button>Internasional</button>
                </ul>
              </div>
              <div>
                <h4 className="text-xl font-semibold mb-6">Bantuan</h4>
                <ul className="space-y-4 text-gray-300">
                  <button>Kontak Kami</button>
                  <button>Laporan Pembajakan</button>
                  <button>Kebijakan</button>
                </ul>
              </div>
            </div>

            {/* Bagian Kanan: Newsletter (Span 3 kolom) */}
            <div className="md:col-span-3">
              <h4 className="text-xl font-semibold mb-6">
                Berlangganan Berita Terbaru
              </h4>
              <div className="relative flex items-center">
                <input
                  type="email"
                  placeholder="Masukan email"
                  className="w-full py-4 pl-4 pr-14 rounded-xl bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
                />
                <button className="absolute right-2 p-2.5 bg-[#0095FF] text-white rounded-lg hover:bg-blue-600 transition-colors">
                  <PaperPlaneTiltIcon size={32} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
