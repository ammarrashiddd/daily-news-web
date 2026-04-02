interface NewsItem {
  title: string;
  category: string;
  date: string;
  image: string;
  description?: string;
}

export default function CategoryNews({ items }: { items: NewsItem[] }) {
  const heroNews = items?.[0];
  const sideNews = items?.slice(1, 6);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 font-sans">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* --- SISI KIRI: HERO SECTION (Inspirasi image_27a4a6.png) --- */}
        <div className="lg:w-2/3">
          <div className="relative group cursor-pointer overflow-hidden rounded-2xl h-[500px]">
            <img
              src={heroNews?.image}
              alt={heroNews?.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>

            {/* Konten Hero */}
            <div className="absolute bottom-0 left-0 p-8 text-white">
              <div className="flex items-center gap-3 mb-4 text-sm font-bold uppercase tracking-widest">
                <span className="text-blue-400">{heroNews?.category}</span>
                <span className="text-gray-400">/</span>
                <span className="text-gray-300">{heroNews?.date}</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold mb-4 leading-tight">
                {heroNews?.title}
              </h1>
              <p className="text-gray-300 line-clamp-2 max-w-2xl text-sm md:text-base">
                {heroNews?.description ||
                  "Penjelasan singkat mengenai berita utama yang sedang hangat dibicarakan hari ini di kategori terkait."}
              </p>
            </div>
          </div>
        </div>

        {/* --- SISI KANAN: SIDEBAR NEWS (Inspirasi image_27a4a6.png & image_aa4cca.png) --- */}
        <div className="lg:w-1/3">
          {/* Tab Navigation (Style image_27a4a6.png) */}
          <div className="flex border-b border-gray-100 mb-6 gap-2">
            <button className="bg-blue-600 text-white px-4 py-2 text-[10px] font-bold uppercase tracking-tighter">
              Latest Post
            </button>
            <button className="bg-gray-50 text-gray-400 px-4 py-2 text-[10px] font-bold uppercase tracking-tighter hover:bg-gray-100">
              Popular
            </button>
            <button className="bg-gray-50 text-gray-400 px-4 py-2 text-[10px] font-bold uppercase tracking-tighter hover:bg-gray-100">
              Trending
            </button>
          </div>

          {/* List Berita Sidebar */}
          <div className="space-y-6">
            {sideNews?.map((news, index) => (
              <div key={index} className="flex gap-4 group cursor-pointer">
                {/* Thumbnail */}
                <div className="relative shrink-0">
                  <div className="w-24 h-16 md:w-28 md:h-20 overflow-hidden rounded-lg">
                    <img
                      src={news.image}
                      alt={news.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </div>

                {/* Info Teks */}
                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-2 text-[9px] font-bold uppercase mb-1">
                    <span className="text-blue-500">{news.category}</span>
                    <span className="text-gray-300">/</span>
                    <span className="text-gray-400">{news.date}</span>
                  </div>
                  <h3 className="text-xs md:text-sm font-bold text-gray-800 leading-snug line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {news.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
