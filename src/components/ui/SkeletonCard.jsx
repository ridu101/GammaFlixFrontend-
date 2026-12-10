export default function SkeletonCard({ aspect = "poster" }) {
  const aspectClass =
    aspect === "wide" ? "aspect-video" : aspect === "square" ? "aspect-square" : "aspect-[3/4]";

  return (
    <div className="space-y-2.5">
      <div className={`w-full ${aspectClass} rounded-xl gf-shimmer border border-white/10`} />
      <div className="h-4 w-3/4 rounded gf-shimmer" />
      <div className="h-3 w-1/2 rounded gf-shimmer" />
    </div>
  );
}
