import React from 'react';

const SHADES = ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'];

// Deterministic pseudo-random pattern so server/client markup matches.
function shade(row: number, col: number): string {
  const n = (row * 31 + col * 17 + ((row + col) % 7) * 13) % 11;
  if (n < 3) return SHADES[0];
  if (n < 6) return SHADES[1];
  if (n < 8) return SHADES[2];
  if (n < 10) return SHADES[3];
  return SHADES[4];
}

export default function ContributionGrid({
  rows = 7,
  cols = 26,
  className = '',
}: {
  rows?: number;
  cols?: number;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`grid gap-[3px] ${className}`}
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
    >
      {Array.from({ length: rows * cols }, (_, i) => {
        const row = Math.floor(i / cols);
        const col = i % cols;
        // A little magenta 'snake' trail running through the grid.
        const isSnake = row === 3 && col >= 8 && col <= 13;
        return (
          <span
            key={i}
            className={`aspect-square rounded-[2px] ${isSnake ? 'cell-pulse' : ''}`}
            style={{
              backgroundColor: isSnake ? '#f7768e' : shade(row, col),
              animationDelay: isSnake ? `${(col - 8) * 0.28}s` : undefined,
            }}
          />
        );
      })}
    </div>
  );
}
