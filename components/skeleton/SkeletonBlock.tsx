import type { CSSProperties } from "react";

export function SkeletonBlock({
  className = "",
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return <span className={`skeleton ${className}`.trim()} style={style} aria-hidden="true" />;
}
