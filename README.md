# Vanilla vs React — React (Vite) 버전

원본 Vanilla 페이지(`../index.html`)를 **Vite + React(JSX)** 로 변환한 버전입니다.

## 실행

```bash
npm install      # 의존성 설치 (최초 1회)
npm run dev      # 개발 서버 → http://localhost:5173
npm run build    # 프로덕션 빌드 → dist/
npm run preview  # 빌드 결과 미리보기
```

## 폴더 구조

```
src/
  main.jsx              앱 진입점
  App.jsx               최상위 — 섹션 조립 + 활성 네비 추적
  index.css             전역 스타일 (원본 style.css 포팅 + 애니메이션)
  data/
    content.js          ★ 모든 콘텐츠 데이터 (카드/표/명령어/파일트리)
  hooks/
    useInView.js        스크롤 등장 감지 (IntersectionObserver)
    useActiveSection.js 현재 섹션 네비 하이라이트
  components/
    Header.jsx Hero.jsx Footer.jsx Section.jsx Reveal.jsx
    ui/    Card / DataTable / FileTree / CodeBlock / Callout / CmdTable
    sections/  Section{Vanilla,ReactDef,Pros,Cons,Setup,Deploy}.jsx
```

## 유지보수 — 카드/항목 추가하는 법

JSX를 복사-붙여넣기 할 필요 없이 **`src/data/content.js` 의 배열에 객체 하나만 추가**하면 됩니다.

```js
// 예: React 장점 카드 추가
export const PROS = [
  // ...기존 항목
  { num: '07', title: '새 장점', desc: '설명...' },  // ← 이 줄만 추가하면 카드 자동 생성
];
```

단점(`CONS`), 문제점(`PROBLEMS`), 명령어(`CMD_GROUPS`), 표(`*_ROWS`),
파일트리(`*_TREE`)도 모두 동일하게 데이터만 수정하면 화면에 반영됩니다.

## 변경 사항 (원본 대비)

- **데이터 / 뷰 분리** — 반복 마크업을 `content.js` 배열 + `.map()` 으로 대체
- **스크롤 등장 애니메이션** — `<Reveal>` 로 페이드 + 슬라이드업, 그리드 stagger,
  `prefers-reduced-motion` 존중, 외부 라이브러리 없음
- **헤더 메뉴 항상 노출** — 햄버거 토글 제거. 모바일은 가로 스크롤 네비
- 카드 hover 시 살짝 떠오르는 효과, 헤더 blur 처리
