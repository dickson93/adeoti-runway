"use client";

export default function AmbientLayer() {
  return (
    <div className="ambient-layer pointer-events-none fixed inset-0 z-[1]" aria-hidden="true">
      <div className="ambient-orb ambient-orb-a" />
      <div className="ambient-orb ambient-orb-b" />
    </div>
  );
}
