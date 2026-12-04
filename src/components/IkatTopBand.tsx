import styles from './IkatTopBand.module.css';

/**
 * Full-width 5px Sambalpuri Ikat stepped-weave band anchoring the top edge
 * of the viewport using Sindoor terracotta (#B83A2D) and indigo (#23395B).
 */
export function IkatTopBand() {
  return (
    <div className={styles.band} aria-hidden="true">
      <svg
        className={styles.svg}
        width="100%"
        height="5"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
      >
        <defs>
          <pattern
            id="sambalpuri-top-weave"
            width="28"
            height="5"
            patternUnits="userSpaceOnUse"
          >
            <rect x="0" y="0" width="28" height="5" fill="var(--bg-page)" />
            <rect x="0" y="2" width="28" height="1" fill="var(--border-outer)" />
            {/* Stepped terracotta & indigo weave repeat */}
            <rect x="0" y="0" width="4" height="2" fill="var(--accent)" />
            <rect x="4" y="2" width="4" height="3" fill="var(--accent)" />
            <rect x="8" y="0" width="4" height="2" fill="var(--accent)" />
            <rect x="14" y="2" width="4" height="3" fill="var(--accent-secondary)" />
            <rect x="18" y="0" width="4" height="2" fill="var(--accent-secondary)" />
            <rect x="22" y="2" width="4" height="3" fill="var(--accent-secondary)" />
          </pattern>
        </defs>
        <rect width="100%" height="5" fill="url(#sambalpuri-top-weave)" />
      </svg>
    </div>
  );
}
