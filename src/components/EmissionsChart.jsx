const data = [
  { y: '2015', v: 36 }, { y: '2017', v: 37 }, { y: '2019', v: 38 },
  { y: '2020', v: 34 }, { y: '2022', v: 37.5 }, { y: '2024', v: 38.4 }, { y: '2026', v: 37.9 },
]

export default function EmissionsChart() {
  const max = 40
  return (
    <div className="chart">
      <svg width="300" height="180" viewBox="0 0 300 180" role="img" aria-label="Gráfico de barras: emisiones mundiales de 2015 a 2026. Los datos están en la tabla de abajo">
        {/* Rayado para la previsión: se distingue de las barras históricas sin depender del color */}
        <defs>
          <pattern id="rayas-prevision" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="6" height="6" fill="#c0392b" />
            <rect width="2" height="6" fill="#5c1010" />
          </pattern>
        </defs>
        {data.map((d, i) => {
          const h = (d.v / max) * 140
          return (
            <g key={d.y}>
              <rect x={12 + i * 41} y={150 - h} width="28" height={h} fill={i === data.length - 1 ? 'url(#rayas-prevision)' : '#1f4e79'} />
              <text x={26 + i * 41} y="168" fontSize="9" textAnchor="middle" fill="#767676">{d.y}</text>
            </g>
          )
        })}
      </svg>
      <div className="chart-legend">
        <span className="legend-swatch" style={{ background: '#1f4e79' }} /> Histórico
        <span className="legend-swatch legend-prevision" /> Previsión
      </div>
      <details className="chart-data">
        <summary>Ver los datos del gráfico</summary>
        <table>
          <caption>Emisiones mundiales por año (unidad no indicada en la fuente)</caption>
          <thead>
            <tr><th scope="col">Año</th><th scope="col">Emisiones</th></tr>
          </thead>
          <tbody>
            {data.map((d, i) => (
              <tr key={d.y}>
                <th scope="row">{d.y}{i === data.length - 1 ? ' (previsión)' : ''}</th>
                <td>{d.v.toLocaleString('es-ES')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      <div className="chart-source">Fuente: elaboración propia</div>
    </div>
  )
}
