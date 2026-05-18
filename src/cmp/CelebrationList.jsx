import React from 'react'

const CelebrationList = () => {
  
  return (
<div
  className="
    rounded-2xl
    p-6
    flex
    flex-col
    gap-4

    bg-white/5
    backdrop-blur-md

    border border-white/10

    shadow-[0_8px_32px_rgba(0,0,0,0.15)]

    text-white
    mb-12
  "
>
  <div className="flex justify-between items-start">
    <div>
      <span
        className="
          uppercase
          tracking-[0.2em]
          text-xs
          font-semibold
          text-white/70
        "
      >
        DAY ONE
      </span>

      <h5 className="text-2xl font-semibold text-white mt-1">
        Haldi Ceremony
      </h5>
    </div>

    <span className="material-symbols-outlined text-yellow-300">
      wb_sunny
    </span>
  </div>

  <p className="text-white/80 leading-relaxed">
    A morning filled with golden hues and laughter as we prepare for the
    journey ahead.
  </p>

  <div className="flex items-center gap-2 text-white/70">
    <span className="material-symbols-outlined text-sm">
      schedule
    </span>

    <span className="text-xs tracking-widest uppercase">
      10:00 AM • Morning Sunrise
    </span>
  </div>
</div>

  )
}

export default CelebrationList