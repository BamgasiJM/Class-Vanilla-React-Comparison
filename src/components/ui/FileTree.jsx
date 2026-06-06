/**
 * 파일 트리. items = [{ type:'folder'|'file', name, indent?, note? }]
 */
export default function FileTree({ items, large = false }) {
  return (
    <div className={`filetree${large ? ' large' : ''}`}>
      {items.map((it, i) => {
        const indentClass = it.indent ? ` indent-${it.indent}` : '';
        return (
          <div key={i} className={`ft-item ft-${it.type}${indentClass}`}>
            {it.name}
            {it.note && <span className="ft-note">{it.note}</span>}
          </div>
        );
      })}
    </div>
  );
}
