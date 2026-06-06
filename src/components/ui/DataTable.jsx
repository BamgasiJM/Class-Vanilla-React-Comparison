/**
 * 데이터 테이블. headers는 문자열 배열, rows는 셀 배열의 배열.
 *   <DataTable headers={['항목','내용']} rows={[['a','b'], ...]} />
 */
export default function DataTable({ headers, rows }) {
  return (
    <table className="data-table">
      <thead>
        <tr>
          {headers.map((h) => (
            <th key={h}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>
            {row.map((cell, j) => (
              <td key={j}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
