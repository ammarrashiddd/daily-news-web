"use client";

import {
  FacebookLogo as FacebookLogoIcon,
  InstagramLogo as InstagramLogoIcon,
  PaperPlaneTilt as PaperPlaneTiltIcon,
  YoutubeLogo as YoutubeLogoIcon,
} from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import useApi from "../../services/api/useApi";
import Image from "next/image";

interface ApiResponse {
  all: string;
  type: string;
  listType: string[];
}

interface RootResponse {
  data: {
    [key: string]: ApiResponse;
  };
}

export default function Footer() {
  const baseurl = `${process.env.NEXT_PUBLIC_INTERNAL_API_URL}/cnn-news`;
  const { data, loading, error } = useApi<RootResponse>(baseurl);
  const router = useRouter();

  if (loading) return <footer className="bg-[#2D3E50] text-white py-16 px-6">Loading...</footer>;
  if (error) return <footer className="bg-[#2D3E50] text-white py-16 px-6">Error: {error}</footer>;

  return (
    <footer className="bg-[#2D3E50] text-white py-16 px-6 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Bagian Kiri: Logo & Sosmed (Span 4 kolom) */}
          <div className="md:col-span-4 space-y-8">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12">
                <Image
                  src="/assets/logos/Standard Collection 10 White.svg"
                  alt="Logo"
                  width={48}
                  height={48}
                />
              </div>
              <span className="text-3xl font-bold tracking-tight">
                Berita Kini
              </span>
            </div>

            <p className="text-gray-400 text-sm">
              © 2026 Berita Kini. All Rights Reserved.
            </p>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white">Ikuti Kami</h4>
              <div className="flex gap-3">
                <YoutubeLogoIcon
                  size={35}
                  className="hover:cursor-pointer hover:scale-110 transition-all duration-50"
                />
                <InstagramLogoIcon
                  size={35}
                  className="hover:cursor-pointer hover:scale-110 transition-all duration-50"
                />
                <FacebookLogoIcon
                  size={35}
                  className="hover:cursor-pointer hover:scale-110 transition-all duration-50"
                />
              </div>
            </div>
          </div>

          {/* Bagian Tengah: Navigasi (Span 5 kolom) */}
          <div className="md:col-span-5 grid grid-cols-2 gap-8">
            <div>
              <h4 className="text-xl font-semibold mb-6 text-white">Telusuri</h4>
              <ul className="flex flex-col items-start gap-4 text-white">
                {data?.data?.["CNN News"]?.listType.map((type: string) => (
                  <Link
                    key={type}
                    href={`/cnn-news/${type}`}
                    className="capitalize transition-all duration-50 hover:scale-105 hover:cursor-pointer text-white"
                  >
                    {type.replace("-", " ")}
                  </Link>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-semibold mb-6 text-white">Bantuan</h4>
              <ul className="text-white flex flex-col items-start gap-4">
                <Link href="#" className="hover:scale-105 transition-all duration-50 hover:cursor-pointer text-white">
                  Kontak Kami
                </Link>
                <Link href="#" className="hover:scale-105 transition-all duration-50 hover:cursor-pointer text-white">
                  Laporan Pembajakan
                </Link>
                <Link href="#" className="hover:scale-105 transition-all duration-50 hover:cursor-pointer text-white">
                  Kebijakan
                </Link>
              </ul>
            </div>
          </div>

          {/* Bagian Kanan: Newsletter (Span 3 kolom) */}
          <div className="md:col-span-3">
            <h4 className="text-xl font-semibold mb-6 text-white">
              Berlangganan Berita Terbaru
            </h4>
            <div className="relative flex items-center">
              <input
                type="email"
                placeholder="Masukan email"
                className="w-full py-4 pl-4 pr-14 rounded-md bg-white text-gray-900 focus:outline-none"
              />
              <button className="absolute right-1 p-2.5 bg-primary-500 text-white rounded-lg hover:cursor-pointer">
                <PaperPlaneTiltIcon size={32} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
