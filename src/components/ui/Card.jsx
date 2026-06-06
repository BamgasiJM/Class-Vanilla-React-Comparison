/** 제목(head) + 내용으로 구성된 기본 카드 */
export default function Card({ head, children }) {
  return (
    <div className="card">
      {head && <div className="card-head">{head}</div>}
      {children}
    </div>
  );
}

/** 카드 안에서 자주 쓰는 "용어 — 설명" 목록 */
export function TermList({ items }) {
  return (
    <ul>
      {items.map((it) => (
        <li key={it.term}>
          <strong>{it.term}</strong> — {it.desc}
        </li>
      ))}
    </ul>
  );
}
