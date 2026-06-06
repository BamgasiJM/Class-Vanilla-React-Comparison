import { useMemo } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Footer from './components/Footer';
import SectionVanilla from './components/sections/SectionVanilla';
import SectionReactDef from './components/sections/SectionReactDef';
import SectionPros from './components/sections/SectionPros';
import SectionCons from './components/sections/SectionCons';
import SectionSetup from './components/sections/SectionSetup';
import SectionDeploy from './components/sections/SectionDeploy';
import { useActiveSection } from './hooks/useActiveSection';
import { NAV_ITEMS } from './data/content';

export default function App() {
  // 네비 활성 하이라이트용 섹션 id 목록 (한 번만 계산)
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const active = useActiveSection(sectionIds);

  return (
    <>
      <Header active={active} />
      <Hero />
      <main className="main-content">
        <SectionVanilla />
        <SectionReactDef />
        <SectionPros />
        <SectionCons />
        <SectionSetup />
        <SectionDeploy />
      </main>
      <Footer />
    </>
  );
}
