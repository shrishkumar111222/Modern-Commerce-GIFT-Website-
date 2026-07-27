"use client";

import * as React from "react";

interface CountdownTimerProps {
  endsAt: string;
  className?: string;
}

function getTimeParts(msRemaining: number) {
  const total = Math.max(0, Math.floor(msRemaining / 1000));
  return {
    hours: Math.floor(total / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

export function CountdownTimer({ endsAt, className }: CountdownTimerProps) {
  const target = React.useMemo(() => new Date(endsAt).getTime(), [endsAt]);
  // Start as null so server and first client render match exactly; the real
  // countdown is computed after mount, avoiding a Date.now()-based hydration mismatch.
  const [remaining, setRemaining] = React.useState<number | null>(null);

  React.useEffect(() => {
    const tick = () => setRemaining(target - Date.now());
    const firstTick = setTimeout(tick, 0);
    const interval = setInterval(tick, 1000);
    return () => {
      clearTimeout(firstTick);
      clearInterval(interval);
    };
  }, [target]);

  if (remaining === null) {
    return (
      <div className={className} aria-hidden="true">
        <div className="text-red-700 flex items-center gap-1 font-mono text-sm font-bold">
          <span className="rounded bg-red-50 px-1.5 py-0.5">--</span>:
          <span className="rounded bg-red-50 px-1.5 py-0.5">--</span>:
          <span className="rounded bg-red-50 px-1.5 py-0.5">--</span>
        </div>
      </div>
    );
  }

  const { hours, minutes, seconds } = getTimeParts(remaining);
  const isOver = remaining <= 0;

  return (
    <div
      className={className}
      role="timer"
      aria-live="off"
      aria-label={
        isOver
          ? "Deal has ended"
          : `Deal ends in ${hours} hours, ${minutes} minutes, ${seconds} seconds`
      }
    >
      {isOver ? (
        <span className="text-ink-subtle text-xs font-semibold">Deal ended</span>
      ) : (
        <div
          className="text-red-700 flex items-center gap-1 font-mono text-sm font-bold"
          aria-hidden="true"
        >
          <span className="rounded bg-red-50 px-1.5 py-0.5">{pad(hours)}</span>:
          <span className="rounded bg-red-50 px-1.5 py-0.5">{pad(minutes)}</span>:
          <span className="rounded bg-red-50 px-1.5 py-0.5">{pad(seconds)}</span>
        </div>
      )}
    </div>
  );
}
