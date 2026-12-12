/** Coffret 3D avec couvercle, ruban et nœud. */
export default function Box3D({ boxRef, lidRef, bc, rc, msg, msgId, open }) {
  return (
    <div className={'box3d' + (open ? ' open' : '')} ref={boxRef} style={{ '--bc': bc, '--rc': rc }}>
      <div className="base">
        <div className="f in" />
        <div className="f fr rib shade-0"><span className="msg" id={msgId}>{msg}</span></div>
        <div className="f bk rib shade-1" />
        <div className="f rt rib shade-2" />
        <div className="f lt rib shade-1" />
        <div className="f bt" />
      </div>
      <div className="lid" ref={lidRef}>
        <div className="f fr rib shade-0" />
        <div className="f bk rib shade-1" />
        <div className="f rt rib shade-2" />
        <div className="f lt rib shade-1" />
        <div className="f tp rib"><div className="bow"><i /><i /><i /><i /></div></div>
      </div>
    </div>
  );
}
