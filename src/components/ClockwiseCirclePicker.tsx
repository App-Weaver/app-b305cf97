"use client";

import { Bot, User } from "lucide-react";

interface ClockwiseCirclePickerProps {
  appSeat: 1 | 2 | 3;
  onSelectAppSeat?: (seat: 1 | 2 | 3) => void;
  activeGuesserSeat?: 1 | 2 | 3;
  compact?: boolean;
}

const SEAT_LABELS: Record<1 | 2 | 3, { x: string; y: string }> = {
  1: { x: "50%", y: "14%" },
  2: { x: "84%", y: "74%" },
  3: { x: "16%", y: "74%" },
};

export function getSeatDisplayName(seat: 1 | 2 | 3, appSeat: 1 | 2 | 3): string {
  if (seat === appSeat) return "JabbleBot";
  const humanSeats = ([1, 2, 3] as const).filter((s) => s !== appSeat);
  return seat === humanSeats[0] ? "Human 1" : "Human 2";
}

export function ClockwiseCirclePicker({
  appSeat,
  onSelectAppSeat,
  activeGuesserSeat,
  compact = false,
}: ClockwiseCirclePickerProps) {
  if (compact) {
    return (
      <div className="flex items-center justify-center gap-2">
        {([1, 2, 3] as const).map((seat, idx) => {
          const isBot = seat === appSeat;
          const isGuesser = seat === activeGuesserSeat;
          return (
            <div key={seat} className="flex items-center gap-1.5">
              <div
                className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold transition-all ${
                  isGuesser
                    ? "bg-[#FF5A36] text-white shadow-sm scale-105"
                    : "bg-white/90 text-[#645876] border border-[#1C1528]/10"
                }`}
              >
                {isBot ? <Bot className="h-3.5 w-3.5" /> : <User className="h-3.5 w-3.5" />}
                <span>{getSeatDisplayName(seat, appSeat)}</span>
                {isGuesser && (
                  <span className="rounded-full bg-white/25 px-1.5 py-0.5 text-[10px] uppercase tracking-wide">
                    Guesser
                  </span>
                )}
              </div>
              {idx < 2 && <span className="text-xs font-bold text-[#645876]/60">→</span>}
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="relative mx-auto h-52 w-full max-w-[290px] select-none">
      {/* Clockwise dashed ring with directional arrows */}
      <svg
        viewBox="0 0 240 200"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <marker
            id="cw-arrow"
            viewBox="0 0 10 10"
            refX="6"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#FF5A36" opacity="0.7" />
          </marker>
        </defs>
        {/* Top -> Bottom Right */}
        <path
          d="M 148 36 A 74 74 0 0 1 196 116"
          fill="none"
          stroke="#FF5A36"
          strokeWidth="2.5"
          strokeDasharray="5 5"
          strokeLinecap="round"
          opacity="0.55"
          markerEnd="url(#cw-arrow)"
        />
        {/* Bottom Right -> Bottom Left */}
        <path
          d="M 164 162 A 74 74 0 0 1 76 162"
          fill="none"
          stroke="#FF5A36"
          strokeWidth="2.5"
          strokeDasharray="5 5"
          strokeLinecap="round"
          opacity="0.55"
          markerEnd="url(#cw-arrow)"
        />
        {/* Bottom Left -> Top */}
        <path
          d="M 44 116 A 74 74 0 0 1 92 36"
          fill="none"
          stroke="#FF5A36"
          strokeWidth="2.5"
          strokeDasharray="5 5"
          strokeLinecap="round"
          opacity="0.55"
          markerEnd="url(#cw-arrow)"
        />
      </svg>

      {/* Center clockwise label */}
      <div className="pointer-events-none absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 text-center">
        <span className="inline-block rounded-full bg-[#FF5A36]/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#FF5A36]">
          Clockwise ↻
        </span>
      </div>

      {/* 3 Seats */}
      {([1, 2, 3] as const).map((seat) => {
        const isBot = seat === appSeat;
        const pos = SEAT_LABELS[seat];
        const name = getSeatDisplayName(seat, appSeat);
        return (
          <button
            key={seat}
            type="button"
            onClick={() => onSelectAppSeat?.(seat)}
            style={{ left: pos.x, top: pos.y }}
            className={`btn-tactile absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center rounded-2xl border-2 px-3 py-2 min-w-[88px] min-h-[58px] shadow-sm cursor-pointer ${
              isBot
                ? "border-[#FF5A36] bg-[#FF5A36] text-white shadow-[#FF5A36]/30 shadow-md"
                : "border-[#1C1528]/12 bg-white text-[#1C1528] hover:border-[#FF5A36]/50"
            }`}
          >
            <div className="flex items-center gap-1">
              {isBot ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4 text-[#645876]" />}
              <span className="text-[11px] font-extrabold uppercase tracking-wide opacity-80">
                Seat {seat}
              </span>
            </div>
            <span className="font-display text-sm font-bold leading-tight mt-0.5">{name}</span>
          </button>
        );
      })}
    </div>
  );
}
