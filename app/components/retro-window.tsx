import type { ReactNode } from "react";

export function WindowTitleBar({ filename }: { filename: string }) {
  return (
    <div className="window-title-bar grid min-h-8 grid-cols-[2rem_minmax(0,1fr)_2rem] items-center gap-2 border-b border-divider bg-title-bar px-3">
      <span aria-hidden="true" className="flex gap-1.5">
        <span className="size-2 rounded-full bg-divider" />
        <span className="size-2 rounded-full bg-divider" />
      </span>
      <p className="text-center font-mono text-meta text-muted leading-tight font-medium [overflow-wrap:anywhere]">{filename}</p>
    </div>
  );
}

export function RetroWindow({ filename, children, className = "", id }: {
  filename: string;
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <article id={id} className={`retro-window flex min-w-0 flex-col rounded-2xl border-(length:--frame-width) border-window-edge bg-surface ${className}`}>
      <WindowTitleBar filename={filename} />
      {children}
    </article>
  );
}
