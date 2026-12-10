export default function Loading() {
  return (
    <div className="min-h-screen bg-[#080808] pt-24 pb-20">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 space-y-8">
        <div className="h-[46vh] rounded-2xl gf-shimmer" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="aspect-video rounded-xl gf-shimmer" />
          ))}
        </div>
      </div>
    </div>
  );
}
