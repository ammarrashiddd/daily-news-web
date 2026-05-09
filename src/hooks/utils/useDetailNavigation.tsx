"use client";

import { useRouter, useParams } from "next/navigation";

interface NewsItems {
  title: string;
  link: string;
  contentSnippet: string;
  isoDate: string;
  image: { small: string; large: string };
}

export default function useDetailNavigation() {
  const router = useRouter();
  const params = useParams();

  const goToDetail = (item: NewsItems, allNews: NewsItems[]) => {
    // 1. Ambil kategori dari link (index ke-3 setelah split '/')
    const categoryFromLink = item.link.split("/")[3];
    const type = params?.type || categoryFromLink;

    // 2. Buat slug dari judul agar URL cantik
    const slug = item.title
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, "")
      .replace(/\s+/g, "-");

    // 3. Eksekusi Navigasi.
    // Kita gunakan sessionStorage untuk data besar (allNews) 
    // dan query param untuk link berita agar bisa di-scrape jika refresh.
    if (typeof window !== "undefined") {
      sessionStorage.setItem("currentNewsItem", JSON.stringify(item));
      sessionStorage.setItem("allNews", JSON.stringify(allNews));
    }

    const encodedLink = encodeURIComponent(item.link);
    router.push(`/cnn-news/${type}/${slug}?url=${encodedLink}`);
  };

  return { goToDetail };
}
