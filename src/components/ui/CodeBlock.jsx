/**
 * 코드 블록. label이 있으면 상단 라벨을 표시합니다.
 * inline=true 는 명령어 표(cmd-table) 안에서 쓰는 가벼운 변형입니다.
 */
export default function CodeBlock({ label, code, inline = false, style }) {
  return (
    <div className={`code-block${inline ? ' inline' : ''}`} style={style}>
      {label && <div className="cb-label">{label}</div>}
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}
