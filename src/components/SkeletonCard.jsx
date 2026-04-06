export default function SkeletonCard() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <div className="skeleton h-5 w-3/4 rounded mb-2" />
      <div className="skeleton h-4 w-1/2 rounded mb-4" />
      <div className="flex gap-4 mb-3">
        <div className="skeleton h-3 w-24 rounded" />
        <div className="skeleton h-3 w-20 rounded" />
      </div>
      <div className="skeleton h-3 w-full rounded mb-2" />
      <div className="skeleton h-3 w-5/6 rounded mb-4" />
      <div className="flex justify-between mt-4 pt-3 border-t border-gray-100">
        <div className="skeleton h-5 w-16 rounded-full" />
        <div className="skeleton h-7 w-20 rounded-lg" />
      </div>
    </div>
  );
}