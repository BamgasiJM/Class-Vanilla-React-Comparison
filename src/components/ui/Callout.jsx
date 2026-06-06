/**
 * 강조 박스. variant: 'mint' | 'pink'
 *   <Callout variant="mint" title="제목"> 본문 </Callout>
 */
export default function Callout({ variant = 'mint', title, children }) {
  return (
    <div className={`callout callout-${variant}`}>
      {title && <strong>{title}</strong>}
      {children}
    </div>
  );
}
