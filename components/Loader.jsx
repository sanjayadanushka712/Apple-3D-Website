"use client"

import { useProgress } from "@react-three/drei"

// Plain DOM overlay rendered outside the R3F Canvas. Using drei's <Html> inside
// a Suspense fallback mounts/unmounts a separate React root during render, which
// triggers React 19's "synchronously unmount a root while rendering" error.
const Loader = () => {
  const { active, progress } = useProgress()

  if (!active) return null

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
      <div className="flex flex-col items-center gap-3 text-sm text-white/70">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/20 border-t-white" />
        <span>Loading... {Math.round(progress)}%</span>
      </div>
    </div>
  )
}

export default Loader
