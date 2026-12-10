export function PageBackground({ variant }: { variant: "dots" | "grid" | "dither" }) {
  return (
    <div aria-hidden="true" className={`page-pattern page-pattern-${variant}`}>
      <canvas data-liquid-pattern={variant} width={1} height={1} />
    </div>
  );
}
