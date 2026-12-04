import styles from './IkatDivider.module.css';

/**
 * Full-width hairline section divider with a centered Sambalpuri-inspired
 * stepped-diamond Ikat motif in terracotta and natural indigo.
 */
export function IkatDivider() {
  return (
    <div className={styles.divider} aria-hidden="true">
      <span className={styles.line} />
      <svg
        className={styles.motif}
        width="220"
        height="16"
        viewBox="0 0 220 16"
        fill="none"
        shapeRendering="crispEdges"
      >
        <rect x="0" y="7" width="12" height="2" fill="var(--accent-secondary)" opacity="0.55" />
        <rect x="14" y="5" width="6" height="2" fill="var(--accent-secondary)" opacity="0.72" />
        <rect x="14" y="9" width="6" height="2" fill="var(--accent-secondary)" opacity="0.72" />

        <rect x="22" y="7" width="6" height="2" fill="var(--accent-secondary)" opacity="0.85" />
        <rect x="28" y="5" width="6" height="2" fill="var(--accent-secondary)" opacity="0.9" />
        <rect x="28" y="9" width="6" height="2" fill="var(--accent-secondary)" opacity="0.9" />
        <rect x="34" y="3" width="6" height="2" fill="var(--accent-secondary)" opacity="0.95" />
        <rect x="34" y="11" width="6" height="2" fill="var(--accent-secondary)" opacity="0.95" />
        <rect x="40" y="1" width="10" height="2" fill="var(--accent-secondary)" />
        <rect x="42" y="7" width="6" height="2" fill="var(--accent)" />
        <rect x="40" y="13" width="10" height="2" fill="var(--accent-secondary)" />
        <rect x="50" y="3" width="6" height="2" fill="var(--accent-secondary)" opacity="0.95" />
        <rect x="50" y="11" width="6" height="2" fill="var(--accent-secondary)" opacity="0.95" />
        <rect x="56" y="5" width="6" height="2" fill="var(--accent-secondary)" opacity="0.9" />
        <rect x="56" y="9" width="6" height="2" fill="var(--accent-secondary)" opacity="0.9" />
        <rect x="62" y="7" width="6" height="2" fill="var(--accent-secondary)" opacity="0.85" />

        <rect x="70" y="7" width="8" height="2" fill="var(--border-outer)" />
        <rect x="80" y="5" width="4" height="2" fill="var(--accent)" opacity="0.75" />
        <rect x="80" y="9" width="4" height="2" fill="var(--accent)" opacity="0.75" />

        <rect x="86" y="7" width="6" height="2" fill="var(--accent)" opacity="0.88" />
        <rect x="92" y="5" width="6" height="2" fill="var(--accent)" opacity="0.95" />
        <rect x="92" y="9" width="6" height="2" fill="var(--accent)" opacity="0.95" />
        <rect x="98" y="3" width="6" height="2" fill="var(--accent)" />
        <rect x="98" y="11" width="6" height="2" fill="var(--accent)" />
        <rect x="104" y="1" width="12" height="2" fill="var(--accent)" />
        <rect x="106" y="5" width="8" height="2" fill="var(--accent-secondary)" />
        <rect x="108" y="7" width="4" height="2" fill="var(--bg-page)" />
        <rect x="106" y="9" width="8" height="2" fill="var(--accent-secondary)" />
        <rect x="104" y="13" width="12" height="2" fill="var(--accent)" />
        <rect x="116" y="3" width="6" height="2" fill="var(--accent)" />
        <rect x="116" y="11" width="6" height="2" fill="var(--accent)" />
        <rect x="122" y="5" width="6" height="2" fill="var(--accent)" opacity="0.95" />
        <rect x="122" y="9" width="6" height="2" fill="var(--accent)" opacity="0.95" />
        <rect x="128" y="7" width="6" height="2" fill="var(--accent)" opacity="0.88" />

        <rect x="136" y="5" width="4" height="2" fill="var(--accent)" opacity="0.75" />
        <rect x="136" y="9" width="4" height="2" fill="var(--accent)" opacity="0.75" />
        <rect x="142" y="7" width="8" height="2" fill="var(--border-outer)" />

        <rect x="152" y="7" width="6" height="2" fill="var(--accent-secondary)" opacity="0.85" />
        <rect x="158" y="5" width="6" height="2" fill="var(--accent-secondary)" opacity="0.9" />
        <rect x="158" y="9" width="6" height="2" fill="var(--accent-secondary)" opacity="0.9" />
        <rect x="164" y="3" width="6" height="2" fill="var(--accent-secondary)" opacity="0.95" />
        <rect x="164" y="11" width="6" height="2" fill="var(--accent-secondary)" opacity="0.95" />
        <rect x="170" y="1" width="10" height="2" fill="var(--accent-secondary)" />
        <rect x="172" y="7" width="6" height="2" fill="var(--accent)" />
        <rect x="170" y="13" width="10" height="2" fill="var(--accent-secondary)" />
        <rect x="180" y="3" width="6" height="2" fill="var(--accent-secondary)" opacity="0.95" />
        <rect x="180" y="11" width="6" height="2" fill="var(--accent-secondary)" opacity="0.95" />
        <rect x="186" y="5" width="6" height="2" fill="var(--accent-secondary)" opacity="0.9" />
        <rect x="186" y="9" width="6" height="2" fill="var(--accent-secondary)" opacity="0.9" />
        <rect x="192" y="7" width="6" height="2" fill="var(--accent-secondary)" opacity="0.85" />

        <rect x="200" y="5" width="6" height="2" fill="var(--accent-secondary)" opacity="0.72" />
        <rect x="200" y="9" width="6" height="2" fill="var(--accent-secondary)" opacity="0.72" />
        <rect x="208" y="7" width="12" height="2" fill="var(--accent-secondary)" opacity="0.55" />
      </svg>
      <span className={styles.line} />
    </div>
  );
}
