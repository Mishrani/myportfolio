/**
 * Pattachitra-inspired 1px double-line inner border with subtle corner
 * diamond ticks. Pair with `.pattachitra-card` on the parent container.
 */
export function PattachitraFrame() {
  return (
    <span className="pattachitra-frame" aria-hidden="true">
      <span className="pattachitra-tick pattachitra-tick--tl" />
      <span className="pattachitra-tick pattachitra-tick--tr" />
      <span className="pattachitra-tick pattachitra-tick--bl" />
      <span className="pattachitra-tick pattachitra-tick--br" />
    </span>
  );
}
