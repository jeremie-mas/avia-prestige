/** Petit coffret 3D qui tourne sur lui-même. */
export default function MiniBox({ s, bc, rc, d, reverse, style, ref }) {
  return (
    <div className="mini" ref={ref} style={{ '--s': s, '--bc': bc, '--rc': rc, '--d': d, animationDirection: reverse ? 'reverse' : undefined, ...style }}>
      <i /><i /><i /><i /><i /><i />
    </div>
  );
}
