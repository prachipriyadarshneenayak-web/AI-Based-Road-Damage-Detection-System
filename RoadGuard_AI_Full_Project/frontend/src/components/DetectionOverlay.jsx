import { CLASS_COLORS } from "../api";

// Draws the detected boxes over an image shown with "object-cover".
// The SVG uses the image's own pixel size as viewBox, and
// preserveAspectRatio "xMidYMid slice" crops exactly like object-cover.
function DetectionOverlay({ result }) {
  if (!result || !result.detections || !result.imageWidth) {
    return null;
  }

  const { imageWidth: w, imageHeight: h } = result;
  const fontSize = Math.max(12, Math.round(w / 45));

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="xMidYMid slice"
    >
      {result.detections.map((d, i) => {
        const [x1, y1, x2, y2] = d.box;
        const color = CLASS_COLORS[d.class_code] || "#22c55e";
        const label = `${d.class_code} ${Math.round(d.confidence * 100)}%`;

        return (
          <g key={i}>
            <rect
              x={x1}
              y={y1}
              width={x2 - x1}
              height={y2 - y1}
              fill="none"
              stroke={color}
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
            />
            <rect
              x={x1}
              y={Math.max(0, y1 - fontSize * 1.3)}
              width={label.length * fontSize * 0.62}
              height={fontSize * 1.3}
              fill={color}
            />
            <text
              x={x1 + fontSize * 0.25}
              y={Math.max(0, y1 - fontSize * 1.3) + fontSize}
              fontSize={fontSize}
              fill="white"
              fontWeight="bold"
              fontFamily="sans-serif"
            >
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default DetectionOverlay;
