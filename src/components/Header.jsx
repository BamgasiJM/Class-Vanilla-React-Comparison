import { NAV_ITEMS } from '../data/content';

/**
 * 상단 고정 헤더. 햄버거 토글을 없애고 메뉴를 항상 노출합니다.
 * 모바일에서는 메뉴가 가로 스크롤로 표시됩니다(가려지지 않음).
 * active prop으로 현재 보고 있는 섹션을 하이라이트합니다.
 */
export default function Header({ active }) {
  return (
    <header id="site-header">
      <div className="header-inner">
        <div className="header-brand">
          <span className="brand-tag">WEB DEV</span>
          <span className="brand-title">Vanilla vs React</span>
        </div>
        <nav className="header-nav">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? 'active' : ''}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
