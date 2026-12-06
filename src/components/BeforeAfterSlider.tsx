import React, { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
  title: string;
  subtitle: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeSrc,
  afterSrc,
  beforeLabel,
  afterLabel,
  title,
  subtitle,
}) => {
  const [position, setPosition] = useState(52);

  return (
    <div className="w-full">
      <div className="mb-5 flex flex-col md:flex-row md:items-end justify-between gap-2">
        <div>
          <h3 className="font-display text-2xl md:text-3xl font-extrabold text-[#303A46] tracking-tight">
            {title}
          </h3>
          <p className="text-[#7B8996] text-sm md:text-base mt-1">{subtitle}</p>
        </div>
        <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#B87950] tabular-nums">
          {beforeLabel} / {afterLabel} · {position}%
        </p>
      </div>

      <div className="relative w-full aspect-[4/3] md:aspect-[16/10] overflow-hidden bg-[#EDF2F5] select-none">
        {/* AFTER full image */}
        <img
          src={afterSrc}
          alt={`${title} — ${afterLabel}`}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* BEFORE clipped layer */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={beforeSrc}
            alt={`${title} — ${beforeLabel}`}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* Clean vertical divider hairline + handle */}
        <div
          className="absolute top-0 bottom-0 w-[2px] bg-[#FAF8F2] pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-[#FAF8F2] text-[#303A46] flex items-center justify-center shadow-md">
            <MoveHorizontal className="w-4 h-4" aria-hidden="true" />
          </div>
        </div>

        {/* Unboxed text labels at bottom corners */}
        <span className="absolute bottom-4 left-5 text-xs font-bold tracking-[0.16em] text-[#FAF8F2] drop-shadow-[0_1px_4px_rgba(0,0,0,0.75)] pointer-events-none">
          {beforeLabel}
        </span>
        <span className="absolute bottom-4 right-5 text-xs font-bold tracking-[0.16em] text-[#FAF8F2] drop-shadow-[0_1px_4px_rgba(0,0,0,0.75)] pointer-events-none">
          {afterLabel}
        </span>

        {/* Accessible range control overlay */}
        <input
          type="range"
          min={5}
          max={95}
          value={position}
          aria-label={`Compare ${beforeLabel} and ${afterLabel} for ${title}`}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>
    </div>
  );
};
