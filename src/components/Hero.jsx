import Reveal from './Reveal';
import { TOC_ITEMS } from '../data/content';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <Reveal as="p" className="hero-kicker">웹페이지 제작 방식 비교</Reveal>
        <Reveal as="h1" className="hero-title" delay={80}>
          Vanilla<br />
          <span className="accent-mint">vs</span>
          <br />
          React
        </Reveal>
        <Reveal as="p" className="hero-desc" delay={160}>
          프레임워크 없이 작성하는 방식과 컴포넌트 기반 라이브러리의 구조적 차이를 분석합니다.
        </Reveal>
      </div>

      <Reveal className="hero-toc" delay={220}>
        <p className="toc-label">목차</p>
        <ol className="toc-list">
          {TOC_ITEMS.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
