const SkeletonBase = ({ className }: { className: string }) => (
  <div className={`bg-gray-200 animate-pulse rounded-md ${className}`} />
);

const Headline = () => (
  <div className="flex flex-row gap-8 mt-15">
    {/* Gambar Kiri (Simulasi Headline Utama) */}
    <div className="w-1/2 aspect-video bg-gray-200 animate-pulse rounded-2xl" />
    {/* Teks Kanan */}
    <div className="w-1/2 space-y-4 pt-4">
      <SkeletonBase className="h-4 w-20" /> {/* Label */}
      <SkeletonBase className="h-10 w-full" /> {/* Judul */}
      <SkeletonBase className="h-10 w-4/5" /> {/* Judul Baris 2 */}
      <SkeletonBase className="h-4 w-full mt-6" /> {/* Deskripsi */}
      <SkeletonBase className="h-4 w-full" />
    </div>
  </div>
);

const Populer = () => (
  <div className="grid grid-cols-3 gap-8 my-12">
    {[...Array(3)].map((_, i) => (
      <div key={i} className="space-y-4 p-4 border-l-2 border-gray-100">
        <SkeletonBase className="w-full aspect-video" />
        <SkeletonBase className="h-6 w-full" />
        <SkeletonBase className="h-4 w-2/3" />
      </div>
    ))}
  </div>
);

const Recomendation = () => (
  <div className="space-y-8 mt-8">
    {[...Array(4)].map((_, i) => (
      <div key={i} className="flex gap-6 items-start">
        <SkeletonBase className="w-48 h-32 shrink-0" />
        <div className="flex-1 space-y-3">
          <SkeletonBase className="h-6 w-3/4" />
          <SkeletonBase className="h-4 w-full" />
          <SkeletonBase className="h-4 w-1/2" />
        </div>
      </div>
    ))}
  </div>
);

export const HomeSkeleton = {
  Headline,
  Populer,
  Recomendation,
};
