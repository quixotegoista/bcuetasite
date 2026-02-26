"use client";

export function SectionDivider() {
  return (
    <div className="flex items-center justify-center py-3 px-6">
      <div className="w-full max-w-5xl mx-auto flex items-center gap-4">
        {/* Left line — teal → cyan gradient */}
        <div
          className="flex-1 h-px"
          style={{
            background: "linear-gradient(to right, transparent, rgba(26,120,136,0.18) 30%, rgba(56,200,232,0.22) 70%, rgba(56,200,232,0.12))",
          }}
        />

        {/* Center diamond cluster — P3R geometric */}
        <div className="relative shrink-0 flex items-center gap-2">
          {/* Small diamond left */}
          <div
            className="h-2 w-2 opacity-30"
            style={{
              clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
              background: "rgba(26,120,136,0.6)",
            }}
          />
          {/* Main diamond */}
          <div className="relative">
            <div
              className="h-4 w-4 border border-border-glass-hover opacity-50"
              style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
            />
            <div
              className="absolute inset-0 h-4 w-4 opacity-25"
              style={{
                clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
                boxShadow: "0 0 10px 3px rgba(56,200,232,0.35)",
                background: "rgba(56,200,232,0.12)",
              }}
            />
          </div>
          {/* Small diamond right */}
          <div
            className="h-2 w-2 opacity-30"
            style={{
              clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
              background: "rgba(26,120,136,0.6)",
            }}
          />
        </div>

        {/* Right line — cyan → teal gradient */}
        <div
          className="flex-1 h-px"
          style={{
            background: "linear-gradient(to left, transparent, rgba(26,120,136,0.18) 30%, rgba(56,200,232,0.22) 70%, rgba(56,200,232,0.12))",
          }}
        />
      </div>
    </div>
  );
}
