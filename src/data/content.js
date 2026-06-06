// ============================================================
//  CONTENT DATA
//  모든 반복 UI(네비, 카드, 표, 명령어, 파일트리 등)를 여기에 모았습니다.
//  → 카드/항목을 추가·수정할 때 이 파일의 배열만 건드리면 됩니다.
//    (JSX 마크업을 복사-붙여넣기 할 필요가 없습니다 — React 재사용의 핵심)
// ============================================================

// ── 네비게이션 ──────────────────────────────────────────────
export const NAV_ITEMS = [
  { id: 'sec-vanilla', label: 'Vanilla' },
  { id: 'sec-react-def', label: 'React 정의' },
  { id: 'sec-pros', label: '장점' },
  { id: 'sec-cons', label: '단점' },
  { id: 'sec-setup', label: '환경 구성' },
  { id: 'sec-deploy', label: '배포' },
];

// ── 목차(TOC) ───────────────────────────────────────────────
export const TOC_ITEMS = [
  { id: 'sec-vanilla', label: '01 — Vanilla 방식의 정의' },
  { id: 'sec-react-def', label: '02 — React 방식의 정의 & 파일 구조' },
  { id: 'sec-pros', label: '03 — React의 장점' },
  { id: 'sec-cons', label: '04 — React의 단점' },
  { id: 'sec-setup', label: '05 — 사전 준비 & npm 명령어' },
  { id: 'sec-deploy', label: '06 — Vercel 배포 과정' },
];

// ── 섹션 1 : Vanilla 구성 요소 ──────────────────────────────
export const VANILLA_PARTS = [
  { term: 'HTML', desc: '페이지의 구조와 콘텐츠' },
  { term: 'CSS', desc: '시각적 스타일과 레이아웃' },
  { term: 'JavaScript', desc: '동작과 상호작용 로직' },
];

// 파일 구조 예시 (Vanilla)
export const VANILLA_TREE = [
  { type: 'folder', name: 'project/' },
  { type: 'file', name: 'index.html', indent: 1 },
  { type: 'file', name: 'style.css', indent: 1 },
  { type: 'file', name: 'main.js', indent: 1 },
  { type: 'folder', name: 'assets/', indent: 1 },
  { type: 'file', name: 'logo.png', indent: 2 },
];

// Vanilla 방식의 특징 (표)
export const VANILLA_FEATURES = [
  ['학습 곡선', '웹 표준 기술 그대로이므로 진입 장벽이 낮습니다'],
  ['의존성', '외부 패키지 없음 — 브라우저만 있으면 실행됩니다'],
  ['빌드 도구', '불필요. 파일을 바로 열거나 서버에 올리면 됩니다'],
  ['DOM 조작', 'document.querySelector, innerHTML 등 직접 제어'],
  ['상태 관리', '전역 변수 또는 모듈 패턴으로 직접 구현해야 합니다'],
];

// Vanilla의 한계 (문제점 카드)
export const PROBLEMS = [
  {
    num: '01',
    title: 'DOM 직접 조작의 복잡성',
    desc: 'UI 상태 변화마다 해당 DOM 노드를 직접 찾아서 수정해야 하므로 코드가 빠르게 난해해집니다.',
  },
  {
    num: '02',
    title: '코드 재사용의 어려움',
    desc: '동일한 UI 패턴이 반복될 때 복사-붙여넣기에 의존하게 됩니다. 컴포넌트 개념이 없어 유지보수가 어렵습니다.',
  },
  {
    num: '03',
    title: '상태와 UI의 동기화 문제',
    desc: '데이터(상태)가 바뀌면 관련 UI를 모두 수동으로 업데이트해야 합니다. 누락이 발생하기 쉽습니다.',
  },
  {
    num: '04',
    title: '팀 협업 구조의 부재',
    desc: '파일 분리 기준이나 코드 구조에 대한 공통 규약이 없어 팀원마다 다른 패턴을 사용하게 됩니다.',
  },
];

// ── 섹션 2 : React 핵심 개념 ────────────────────────────────
export const REACT_CONCEPTS = [
  { term: '컴포넌트', desc: 'UI를 독립적인 단위로 분리' },
  { term: 'JSX', desc: 'JavaScript 안에 HTML처럼 작성하는 문법' },
  { term: 'Virtual DOM', desc: '변경된 부분만 실제 DOM에 반영' },
  { term: '단방향 데이터 흐름', desc: 'Props를 통해 부모 → 자식으로 전달' },
  { term: 'State / Hooks', desc: '컴포넌트 내부 상태와 생명주기 관리' },
];

// Vite + React 파일 구조
export const REACT_TREE = [
  { type: 'folder', name: 'my-react-app/' },
  { type: 'file', name: 'index.html', indent: 1, note: '— 앱의 진입점 HTML (id="root" 포함)' },
  { type: 'file', name: 'vite.config.js', indent: 1, note: '— 빌드 도구 설정' },
  { type: 'file', name: 'package.json', indent: 1, note: '— 프로젝트 메타 & 의존성 목록' },
  { type: 'file', name: 'package-lock.json', indent: 1, note: '— 의존성 버전 잠금 파일' },
  { type: 'file', name: '.gitignore', indent: 1 },
  { type: 'folder', name: 'node_modules/', indent: 1, note: '— 설치된 패키지 (git 제외 대상)' },
  { type: 'folder', name: 'public/', indent: 1, note: '— 정적 자산 (그대로 배포)' },
  { type: 'file', name: 'favicon.ico', indent: 2 },
  { type: 'folder', name: 'src/', indent: 1, note: '— 실제 작업 폴더' },
  { type: 'file', name: 'main.jsx', indent: 2, note: '— React 앱 마운트 진입점' },
  { type: 'file', name: 'App.jsx', indent: 2, note: '— 최상위 컴포넌트' },
  { type: 'file', name: 'App.css', indent: 2 },
  { type: 'file', name: 'index.css', indent: 2, note: '— 전역 스타일' },
  { type: 'folder', name: 'components/', indent: 2, note: '— 재사용 컴포넌트' },
  { type: 'file', name: 'Header.jsx', indent: 3 },
  { type: 'file', name: 'Button.jsx', indent: 3 },
  { type: 'folder', name: 'pages/', indent: 2 },
  { type: 'file', name: 'Home.jsx', indent: 3 },
  { type: 'file', name: 'About.jsx', indent: 3 },
  { type: 'folder', name: 'assets/', indent: 2 },
  { type: 'file', name: 'logo.svg', indent: 3 },
];

// ── 섹션 3 : React 장점 카드 ────────────────────────────────
export const PROS = [
  {
    num: '01',
    title: '컴포넌트 재사용',
    desc: 'UI를 Button, Card, Modal 등 독립적인 컴포넌트로 분리하면 동일한 컴포넌트를 여러 페이지에서 가져다 쓸 수 있습니다. 수정이 필요할 때 한 곳만 변경하면 됩니다.',
  },
  {
    num: '02',
    title: '선언적 UI',
    desc: '상태(state)가 바뀌면 React가 알아서 UI를 다시 렌더링합니다. DOM을 직접 조작하는 코드를 작성할 필요가 없어, 로직이 훨씬 단순해집니다.',
  },
  {
    num: '03',
    title: 'Virtual DOM 성능 최적화',
    desc: '실제 DOM 대신 메모리 내 가상 DOM을 먼저 계산하고, 변경된 부분만 실제 DOM에 반영합니다. 대규모 UI 업데이트에서 성능 이점이 있습니다.',
  },
  {
    num: '04',
    title: '방대한 생태계',
    desc: 'React Router(라우팅), React Query(서버 상태), Zustand/Redux(전역 상태), Tailwind CSS 등 검증된 써드파티 라이브러리가 풍부합니다.',
  },
  {
    num: '05',
    title: '팀 협업 용이성',
    desc: '컴포넌트 단위 분리, 파일 구조 규약 덕분에 여러 개발자가 동시에 작업해도 충돌을 최소화할 수 있습니다.',
  },
  {
    num: '06',
    title: 'Next.js와의 연계',
    desc: 'React 기반의 Next.js를 통해 서버사이드 렌더링(SSR), 정적 사이트 생성(SSG), API 라우트 등 풀스택 기능으로 확장할 수 있습니다.',
  },
];

// ── 섹션 4 : React 단점 ─────────────────────────────────────
export const CONS = [
  {
    tag: '학습 비용',
    desc: 'JSX 문법, 컴포넌트 생명주기, Hook(useState, useEffect, useCallback 등), 상태 관리 패턴까지 학습해야 할 개념이 많습니다. 순수 HTML/CSS만 알고 있다면 진입 장벽이 높습니다.',
  },
  {
    tag: '빌드 환경 필수',
    desc: 'Node.js, npm, Vite(또는 Webpack) 등 빌드 도구가 반드시 필요합니다. 파일을 바로 브라우저에서 열어볼 수 없으며, 개발 서버를 별도로 실행해야 합니다.',
  },
  {
    tag: '초기 번들 크기',
    desc: 'React 런타임 자체의 크기가 추가됩니다. 간단한 정적 페이지에 React를 도입하면 오히려 불필요한 오버헤드가 생깁니다.',
  },
  {
    tag: '과도한 추상화',
    desc: 'DOM이 어떻게 동작하는지 직접 볼 수 없어, 내부 동작을 이해하기 어렵습니다. 디버깅 시 Virtual DOM 레이어 때문에 문제 원인을 파악하기 복잡해질 수 있습니다.',
  },
  {
    tag: '의존성 관리 부담',
    desc: 'package.json의 패키지들이 지속적으로 업데이트되며, 버전 충돌이나 보안 취약점을 주기적으로 관리해야 합니다. node_modules 폴더는 수백 MB에 달하기도 합니다.',
  },
  {
    tag: '소규모 프로젝트에 과도',
    desc: '단순한 랜딩 페이지나 소규모 정적 사이트에는 Vanilla 방식이 훨씬 빠르고 간결합니다. React는 복잡한 상태와 상호작용이 있는 SPA(단일 페이지 앱)에 적합합니다.',
  },
];

// ── 섹션 5 : npm 명령어 ─────────────────────────────────────
export const CMD_HEADER = ['명령어', '설명'];

export const CMD_GROUPS = [
  {
    title: '프로젝트 생성',
    rows: [
      { cmd: 'npm create vite@latest my-app', desc: 'Vite로 새 프로젝트 생성 (대화형 옵션 선택)' },
      { cmd: 'npm create vite@latest my-app -- --template react', desc: 'React + JavaScript 템플릿으로 바로 생성' },
      { cmd: 'npm create vite@latest my-app -- --template react-ts', desc: 'React + TypeScript 템플릿으로 생성' },
    ],
  },
  {
    title: '의존성 설치 & 개발 서버',
    rows: [
      { cmd: 'cd my-app\nnpm install', desc: '프로젝트 폴더 진입 후 의존성 설치 (node_modules 생성)' },
      { cmd: 'npm run dev', desc: '개발 서버 실행 — localhost:5173 에서 확인' },
      { cmd: 'npm run build', desc: '프로덕션 빌드 — dist/ 폴더에 결과물 생성' },
      { cmd: 'npm run preview', desc: '빌드된 dist/ 결과물을 로컬에서 미리보기' },
    ],
  },
  {
    title: '패키지 관리',
    rows: [
      { cmd: 'npm install react-router-dom', desc: '특정 패키지 설치 (예: 라우팅 라이브러리)' },
      { cmd: 'npm install -D tailwindcss', desc: '개발 의존성으로 설치 (-D 또는 --save-dev)' },
      { cmd: 'npm uninstall 패키지명', desc: '패키지 제거' },
      { cmd: 'npm update', desc: '모든 패키지를 최신 버전으로 업데이트' },
      { cmd: 'npm list', desc: '현재 설치된 패키지 목록 확인' },
    ],
  },
];

// JavaScript vs TypeScript 표
export const LANG_TABLE_HEADERS = ['구분', 'JavaScript (react)', 'TypeScript (react-ts)'];
export const LANG_TABLE_ROWS = [
  ['파일 확장자', '.jsx, .js', '.tsx, .ts'],
  ['타입 선언', '불필요', '필수 (변수/함수에 타입 명시)'],
  ['IDE 지원', '기본', '자동완성, 오류 감지 강화'],
  ['학습 난이도', '낮음', '상대적으로 높음'],
  ['추천 대상', '입문자, 빠른 프로토타이핑', '팀 프로젝트, 대규모 앱'],
];

// ── 섹션 6 : 배포 ───────────────────────────────────────────
export const GITIGNORE_CODE = `# 의존성 패키지 (용량이 크고 npm install로 재생성 가능)
node_modules/

# 빌드 결과물 (배포 시 Vercel이 자체 빌드함)
dist/

# 환경 변수 (API 키 등 민감 정보)
.env
.env.local
.env.production

# 에디터 설정
.vscode/
.idea/

# OS 파일
.DS_Store
Thumbs.db`;

export const DIST_TREE = [
  { type: 'folder', name: 'dist/' },
  { type: 'file', name: 'index.html', indent: 1, note: '— 최종 HTML (스크립트 태그 포함)' },
  { type: 'folder', name: 'assets/', indent: 1 },
  { type: 'file', name: 'index-Dz2l9kqX.js', indent: 2, note: '— 번들링된 JS (해시 포함)' },
  { type: 'file', name: 'index-BnMY2p9k.css', indent: 2, note: '— 번들링된 CSS' },
];

export const GIT_CODE = `# Git 초기화 (이미 되어 있다면 생략)
git init

# 모든 파일 스테이징
git add .

# 커밋
git commit -m "feat: initial React project setup"

# GitHub 원격 저장소 연결 (GitHub에서 새 저장소 생성 후)
git remote add origin https://github.com/username/my-app.git

# 업로드
git push -u origin main`;

export const VERCEL_BUILD_CODE = `Framework Preset : Vite
Build Command    : npm run build
Output Directory : dist
Install Command  : npm install`;

// Vercel 배포 단계
export const DEPLOY_STEPS = [
  { node: 'vercel.com 접속 후 GitHub 계정으로 로그인합니다.', bold: 'vercel.com' },
  { node: 'New Project 클릭 후 GitHub 저장소 목록에서 해당 저장소를 선택합니다.', bold: 'New Project' },
  // 3번째 단계는 코드 블록을 포함하므로 컴포넌트에서 직접 렌더링합니다.
];
