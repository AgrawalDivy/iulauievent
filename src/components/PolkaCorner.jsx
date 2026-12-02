// Decorative polka-dot cluster: dots are largest/most opaque at the anchored
// corner and shrink + fade toward the opposite side.
export default function PolkaCorner({ corner = 'bl', cols = 9, rows = 9, gap = 26, fill = '#0e2a52', className = '' }) {
  const anchor = { tl: [0, 0], tr: [cols - 1, 0], bl: [0, rows - 1], br: [cols - 1, rows - 1] }[corner]
  const maxD = Math.hypot(cols - 1, rows - 1)
  const dots = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const t = 1 - Math.hypot(c - anchor[0], r - anchor[1]) / maxD // 1 at corner → 0 far away
      dots.push(
        <circle key={`${r}-${c}`} cx={c * gap + gap / 2} cy={r * gap + gap / 2} r={1 + t * 4.2} opacity={t * t * 0.42} />,
      )
    }
  }
  return (
    <svg width={cols * gap} height={rows * gap} fill={fill} aria-hidden="true" className={className}>
      {dots}
    </svg>
  )
}
