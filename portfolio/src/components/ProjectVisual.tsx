import type { Project } from "@/lib/data";

const bars = [36, 48, 43, 61, 54, 67, 63, 82, 71, 86, 93, 97];

export default function ProjectVisual({ visual }: { visual: Project["visual"] }) {
  return (
    <div className={`project-visual visual-${visual}`} aria-hidden="true">
      {visual === "charging" && (
        <div className="network-figure">
          <div className="network-hub">OCPP<span>2.0.1</span></div>
          <div className="network-branches">
            <span>CHARGER</span><span>FLEET</span><span>EVIDENCE</span>
          </div>
        </div>
      )}
      {visual === "mosaic" && (
        <div className="device-figure">
          <div className="web-device"><i /><i /><i /><span /><span /><b /></div>
          <div className="mobile-device"><i /><span /><span /><b /></div>
        </div>
      )}
      {visual === "dca" && (
        <div className="bar-figure">
          {bars.map((height, index) => <span key={index} style={{ height: `${height}%` }} />)}
        </div>
      )}
      {visual === "kanban" && (
        <div className="board-figure">
          {[3, 2, 3].map((length, column) => (
            <div key={column}>
              <b />
              {Array.from({ length }, (_, card) => <i key={card} />)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
