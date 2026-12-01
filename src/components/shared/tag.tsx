export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded border border-line px-2 py-0.5 font-mono text-[11px] text-muted">{children}</span>
  );
}
