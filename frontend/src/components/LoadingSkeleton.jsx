import React from "react";

function SkeletonBlock({ className }) {
  return (
    <div className={`shimmer bg-white/5 rounded-xl ${className}`} />
  );
}

export default function LoadingSkeleton() {
  return (
    <div className="space-y-6 animate-fadeInUp">
      <SkeletonBlock className="h-48" />
      <div className="grid grid-cols-3 gap-3">
        <SkeletonBlock className="h-36" />
        <SkeletonBlock className="h-36" />
        <SkeletonBlock className="h-36" />
      </div>
      <SkeletonBlock className="h-40" />
      <SkeletonBlock className="h-56" />
      <SkeletonBlock className="h-40" />
    </div>
  );
}
