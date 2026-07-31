export default function GrainOverlay({ hidden = false }: { hidden?: boolean }) {
  if (hidden) return null;

  return (
    <div
      className="grain-overlay pointer-events-none fixed inset-0 z-[30] opacity-[0.035]"
      aria-hidden="true"
    />
  );
}
