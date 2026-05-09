"use client";

import { useEffect, useState } from "react";
import useApi from "../../services/api/useApi";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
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

export default function Navbar() {
  const baseurl = `${process.env.NEXT_PUBLIC_INTERNAL_API_URL}/cnn-news`;
  const { data, loading, error } = useApi<RootResponse>(baseurl);
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (loading) return <div className="fixed top-0 w-full p-4 bg-white z-50">Loading...</div>;
  if (error) return <div className="fixed top-0 w-full p-4 bg-white z-50 text-red-500">Error: {error}</div>;

  return (
    <nav
      className={`fixed top-0 left-0 w-full p-4 z-50 transition-colors duration-300 border-b-2 border-gray-200 
        ${scrolled ? "bg-primary-600 text-white shadow-md" : "bg-white text-dark-700"}`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link
          href="/"
          className="flex items-center gap-x-2 hover:cursor-pointer"
        >
          <Image
            src={
              scrolled
                ? "/assets/logos/Standard Collection 10 White.svg"
                : "/assets/logos/Standard Collection 10 Blue.svg"
            }
            alt="logo-brand"
            width={44}
            height={44}
          />
          <h6 className="body-large-semibold">Berita Kini</h6>
        </Link>

        <div className="flex gap-8 text-dark-400 body-medium-semibold items-center">
          <Link
            href="/"
            className={`transition-all duration-200 hover:cursor-pointer hover:text-primary-500 
              ${pathname === "/" ? "text-primary-500 font-bold" : scrolled ? "text-dark-50 hover:text-white" : "text-dark-700"} 
              ${!data ? "hidden" : ""}`}
          >
            Beranda
          </Link>
          {[
            { id: "terbaru", label: "Terbaru" },
            { id: "hiburan", label: "Hiburan" },
            { id: "gaya-hidup", label: "Gaya Hidup" },
            { id: "olahraga", label: "Olahraga" },
            { id: "nasional", label: "Nasional" },
            { id: "internasional", label: "Internasional" },
          ].map((cat) => {
            const href = `/cnn-news/${cat.id}`;
            const isActive = pathname === href;
            return (
              <Link
                key={cat.id}
                href={href}
                className={`capitalize transition-all duration-200 hover:cursor-pointer hover:text-primary-500 
                  ${scrolled ? "text-white/70 hover:text-white" : "text-dark-700"}`}
              >
                {cat.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
