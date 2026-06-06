import Reveal from './Reveal';

/**
 * 모든 섹션 공통 레이아웃 (번호 라벨 + 제목 + 본문).
 * 제목/라벨은 스크롤 시 등장 애니메이션이 적용됩니다.
 */
export default function Section({ id, label, title, children }) {
  return (
    <section id={id} className="section">
      <Reveal as="div" className="section-label">{label}</Reveal>
      <Reveal as="h2" className="section-title" delay={60}>{title}</Reveal>
      <div className="section-body">{children}</div>
    </section>
  );
}
