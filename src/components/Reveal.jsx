import { useInView } from '../hooks/useInView';

/**
 * 스크롤하여 화면에 들어올 때 페이드 + 슬라이드업으로 등장하는 래퍼.
 *
 *   <Reveal>...</Reveal>                      기본 div
 *   <Reveal as="article" className="card">    태그/클래스 지정 (그 요소 자체가 등장)
 *   <Reveal delay={120}>                       등장 지연(ms) — 그리드 stagger에 사용
 */
export default function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const [ref, inView] = useInView();

  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? 'reveal--in' : ''} ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}
