import { motion } from 'framer-motion'

export function SkeletonBlock({ className = '', rounded = 'rounded-[2px]' }) {
  return <div className={`skeleton-shimmer ${rounded} ${className}`} aria-hidden="true" />
}

export function SectionSkeleton() {
  return (
    <section className="py-24 border-b border-line relative" aria-hidden="true">
      <div className="px-6 md:px-12 max-w-7xl mx-auto">
        <div className="mb-16 space-y-4">
          <div className="flex items-center gap-2">
            <span className="eyebrow-marker opacity-60" />
            <SkeletonBlock className="h-3 w-36" />
          </div>
          <SkeletonBlock className="h-10 md:h-14 w-3/4 max-w-xl" />
          <SkeletonBlock className="h-4 w-2/3 max-w-lg" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 md:divide-x divide-line border-t border-line">
          {[0, 1, 2].map((col) => (
            <div key={col} className="py-8 md:py-10 md:px-8 first:pl-0 last:pr-0 space-y-4">
              <SkeletonBlock className="h-3 w-8" />
              <SkeletonBlock className="h-7 w-4/5" />
              <div className="space-y-2">
                <SkeletonBlock className="h-3.5 w-full" />
                <SkeletonBlock className="h-3.5 w-11/12" />
                <SkeletonBlock className="h-3.5 w-3/4" />
              </div>
              <div className="pt-4 border-t border-line flex gap-3">
                <SkeletonBlock className="h-3 w-16" />
                <SkeletonBlock className="h-3 w-20" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function PageSkeleton() {
  return (
    <motion.div
      key="page-skeleton"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      role="status"
      aria-label="Loading portfolio"
      className="min-h-screen bg-base text-ink relative"
    >
      {/* Top 2px loading hairline */}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-line z-50 overflow-hidden">
        <div className="h-full w-1/3 bg-accent animate-pulse" />
      </div>

      {/* Hero Skeleton */}
      <section className="pt-16 md:pt-20 pb-28 border-b border-line relative overflow-hidden">
        <div className="px-6 md:px-12 max-w-7xl mx-auto">
          {/* Eyebrow + Flashlight pill placeholder */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-2">
              <span className="eyebrow-marker opacity-70" />
              <SkeletonBlock className="h-3 w-64 sm:w-80" />
            </div>
            <SkeletonBlock className="h-7 w-36" rounded="rounded-full" />
          </div>

          {/* Display H1 Skeleton Lines */}
          <div className="space-y-3 sm:space-y-4 max-w-5xl mb-8">
            <SkeletonBlock className="h-12 sm:h-16 md:h-20 lg:h-24 w-full" />
            <SkeletonBlock className="h-12 sm:h-16 md:h-20 lg:h-24 w-5/6" />
            <SkeletonBlock className="h-12 sm:h-16 md:h-20 lg:h-24 w-2/3 md:hidden" />
          </div>

          {/* Rotating Role Line Skeleton */}
          <div className="flex items-center gap-2 mb-8">
            <span className="font-mono text-xs text-accent">→</span>
            <SkeletonBlock className="h-3.5 w-56" />
          </div>

          {/* Supporting Copy Skeleton */}
          <div className="space-y-2.5 max-w-2xl mb-12">
            <SkeletonBlock className="h-5 w-full" />
            <SkeletonBlock className="h-5 w-4/5" />
          </div>

          {/* CTA Pill Row Skeleton */}
          <div className="flex flex-wrap items-center gap-4">
            <SkeletonBlock className="h-11 w-44" rounded="rounded-full" />
            <SkeletonBlock className="h-11 w-40" rounded="rounded-full" />
          </div>

          {/* Bottom Hairline Meta Row Skeleton */}
          <div className="flex flex-wrap gap-x-8 gap-y-3 mt-14 pt-6 border-t border-line">
            <SkeletonBlock className="h-3 w-52" />
            <SkeletonBlock className="h-3 w-48" />
            <SkeletonBlock className="h-3 w-56" />
          </div>
        </div>
      </section>

      {/* About Section Skeleton Preview */}
      <SectionSkeleton />

      {/* Left Edge SectionIndicator Skeleton */}
      <div
        className="fixed left-3 md:left-8 top-1/2 -translate-y-1/2 z-30 flex flex-col items-start gap-4"
        aria-hidden="true"
      >
        {[0, 1, 2, 3, 4].map((idx) => (
          <div key={idx} className="flex items-center gap-3">
            <span className={`h-px ${idx === 0 ? 'w-7 bg-accent/60' : 'w-5 bg-line'}`} />
            <SkeletonBlock className="hidden md:block h-2.5 w-14" />
          </div>
        ))}
      </div>

      {/* Bottom GlassDock Skeleton */}
      <div
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-3 rounded-full bg-surface border border-line px-5 sm:px-7 py-2.5 sm:py-3"
        aria-hidden="true"
      >
        <SkeletonBlock className="h-9 w-28" rounded="rounded-full" />
        <SkeletonBlock className="h-9 w-9" rounded="rounded-full" />
        <SkeletonBlock className="h-9 w-9" rounded="rounded-full" />
        <SkeletonBlock className="h-9 w-9" rounded="rounded-full" />
        <span className="h-6 w-px bg-line mx-1" />
        <SkeletonBlock className="h-9 w-9" rounded="rounded-full" />
        <SkeletonBlock className="h-9 w-9" rounded="rounded-full" />
      </div>
    </motion.div>
  )
}
