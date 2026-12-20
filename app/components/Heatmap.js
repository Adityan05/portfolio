"use client";

import { useState } from "react";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
});
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function intensity(n) {
  if (n < 3) return n;
  return n < 6 ? 3 : 4;
}

export default function Heatmap({ days, end }) {
  const last = days.length - 1;
  const [selected, setSelected] = useState(null);
  const start = Date.parse(end) - last * 86400000;
  const offset = new Date(start).getUTCDay();
  const index = selected ?? last;
  const count = days[index];
  const detail = `${dateFormat.format(start + index * 86400000)} · ${count} submission${count === 1 ? "" : "s"}`;

  function navigate(event) {
    const positions = {
      ArrowRight: index + 7, ArrowLeft: index - 7,
      ArrowDown: index + 1, ArrowUp: index - 1,
      Home: 0, End: last,
    };
    if (!Object.hasOwn(positions, event.key)) return;
    event.preventDefault();
    setSelected(Math.min(last, Math.max(0, positions[event.key])));
  }

  return (
    <div className="calendar">
      <div className="months" aria-hidden="true">
        {days.map((_, i) => {
          const date = new Date(start + i * 86400000);
          if (date.getUTCDate() !== 1 || last - i < 10) return null;
          const column = 1 + Math.floor((offset + i) / 7);
          return <span key={i} style={{ gridColumn: column }}>{months[date.getUTCMonth()]}</span>;
        })}
      </div>
      <div
        className="heatmap"
        role="slider"
        tabIndex={0}
        aria-label="LeetCode submissions by day. Up and down move by day, left and right by week."
        aria-valuemin={0}
        aria-valuemax={last}
        aria-valuenow={index}
        aria-valuetext={detail}
        onKeyDown={navigate}
        onFocus={() => setSelected((previous) => previous ?? last)}
        onBlur={() => setSelected(null)}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse" && !event.currentTarget.matches(":focus-visible")) {
            setSelected(null);
          }
        }}
      >
        {days.map((n, i) => (
          <span
            key={i}
            style={i === 0 ? { gridRowStart: offset + 1 } : undefined}
            data-level={intensity(n)}
            className={selected === i ? "chosen" : undefined}
            onPointerEnter={() => setSelected(i)}
            onClick={() => setSelected(i)}
          />
        ))}
      </div>
      <div className="calendar-key">
        <span>{selected === null ? `${dateFormat.format(start)} – ${dateFormat.format(Date.parse(end))}` : detail}</span>
        <span className="legend">
          Less {[0, 1, 2, 3, 4].map((level) => <span key={level} data-level={level} />)} More
        </span>
      </div>
    </div>
  );
}
