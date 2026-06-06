import Section from '../Section';
import Reveal from '../Reveal';
import Card, { TermList } from '../ui/Card';
import DataTable from '../ui/DataTable';
import FileTree from '../ui/FileTree';
import { VANILLA_PARTS, VANILLA_TREE, VANILLA_FEATURES, PROBLEMS } from '../../data/content';

export default function SectionVanilla() {
  return (
    <Section id="sec-vanilla" label="01" title="Vanilla 방식의 정의">
      <Reveal as="p" className="lead">
        HTML, CSS, JavaScript를 별도의 프레임워크나 라이브러리 없이 직접 작성하는 방식입니다.
        "Vanilla"는 아무것도 추가되지 않은 순수한 상태를 의미합니다.
      </Reveal>

      <div className="card-row">
        <Reveal className="card">
          <div className="card-head">구성 요소</div>
          <TermList items={VANILLA_PARTS} />
        </Reveal>
        <Reveal className="card" delay={80}>
          <div className="card-head">파일 구조 예시</div>
          <FileTree items={VANILLA_TREE} />
        </Reveal>
      </div>

      <Reveal as="h3">Vanilla 방식의 특징</Reveal>
      <Reveal>
        <DataTable headers={['항목', '내용']} rows={VANILLA_FEATURES} />
      </Reveal>

      <Reveal as="h3">Vanilla의 한계 — React 탄생 배경</Reveal>
      <Reveal as="p">프로젝트 규모가 커질수록 다음과 같은 문제가 심화됩니다.</Reveal>
      <div className="problem-list">
        {PROBLEMS.map((p, i) => (
          <Reveal className="problem-item" key={p.num} delay={(i % 2) * 80}>
            <span className="pi-badge accent-pink">{p.num}</span>
            <div>
              <strong>{p.title}</strong>
              <p>{p.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
