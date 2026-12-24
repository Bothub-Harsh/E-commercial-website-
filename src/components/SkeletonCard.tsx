import React from 'react';

export const SkeletonCard: React.FC = () => (
  <div className="flex flex-col gap-3" aria-hidden="true">
    <div className="aspect-[3/4] w-full skeleton-shimmer" />
    <div className="flex items-center justify-between pt-1">
      <div className="h-2.5 w-24 skeleton-shimmer" />
      <div className="h-2.5 w-12 skeleton-shimmer" />
    </div>
    <div className="h-4 w-3/4 skeleton-shimmer" />
    <div className="h-3 w-1/3 skeleton-shimmer" />
  </div>
);
