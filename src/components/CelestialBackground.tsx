import React from 'react';

export default function CelestialBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute left-1/2 top-0 h-px w-full max-w-5xl -translate-x-1/2 bg-stone-200/70" />
    </div>
  );
}
