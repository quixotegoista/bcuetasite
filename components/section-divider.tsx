"use client";

export function SectionDivider() {
  return (
    <div className="flex items-center justify-center py-2 px-6">
      <div className="w-full max-w-5xl mx-auto flex items-center gap-4">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border-glass-hover to-border-glass" />
        <div className="relative shrink-0">
          <div
            className="h-4 w-4 border border-border-glass-hover opacity-50"
            style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
          />
          {/* P3R cyan glow */}
          <div
            className="absolute inset-0 h-4 w-4 opacity-20"
            style={{
              clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
              boxShadow: "0 0 8px 2px rgba(40,180,240,0.3)",
              background: "rgba(40,180,240,0.08)",
            }}
          />
        </div>
        <div className="flex-1 h-px bg-gradient-to-l from-transparent via-border-glass-hover to-border-glass" />
      </div>
    </div>
  );
}
