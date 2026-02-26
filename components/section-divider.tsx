"use client";

export function SectionDivider() {
  return (
    <div className="flex items-center justify-center py-2 px-6">
      <div className="w-full max-w-5xl mx-auto flex items-center gap-4">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent to-border-glass" />
        <div
          className="h-4 w-4 border border-border-glass-hover opacity-40 shrink-0"
          style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
        />
        <div className="flex-1 h-px bg-gradient-to-l from-transparent to-border-glass" />
      </div>
    </div>
  );
}
