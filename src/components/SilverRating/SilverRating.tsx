interface Props {
  /** 0–5 inclusive (supports halves via 4.5 etc) */
  value: number;
  segments?: number;
  width?: number;
}

/**
 * Editorial line-segment rating: 5 short horizontal silver lines.
 * Filled segments = full opacity. Unfilled = 18% opacity.
 */
export default function SilverRating({ value, segments = 5, width = 16 }: Props) {
  return (
    <span
      role="img"
      aria-label={`${value} out of ${segments}`}
      style={{ display: "inline-flex", gap: 6, alignItems: "center" }}
    >
      {Array.from({ length: segments }).map((_, i) => {
        const filled = i < Math.floor(value);
        const half = !filled && i < value;
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              width,
              height: 1,
              background: "var(--moonsilver)",
              opacity: filled ? 1 : half ? 0.55 : 0.18,
            }}
          />
        );
      })}
    </span>
  );
}
