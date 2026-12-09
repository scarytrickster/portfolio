import type { ReactNode } from "react";

export function WindowTitleBar({ filename }: { filename: string }) {
  return (
    <div className="grid min-h-8 grid-cols-[2rem_minmax(0,1fr)_2rem] items-center gap-2 border-b-2 border-divider bg-title-bar px-3">
      <span aria-hidden="true" className="flex gap-1.5">
        <span className="size-2.5 rounded-full border-2 border-divider bg-background" />
        <span className="size-2.5 rounded-full border-2 border-divider bg-background" />
      </span>
      <p className="text-center text-sm leading-tight font-medium [overflow-wrap:anywhere]">{filename}</p>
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
    <article id={id} className={`retro-window flex min-w-0 flex-col border-2 border-divider bg-background ${className}`}>
      <WindowTitleBar filename={filename} />
      {children}
    </article>
  );
}
