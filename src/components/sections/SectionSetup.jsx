import Section from '../Section';
import Reveal from '../Reveal';
import Card from '../ui/Card';
import CodeBlock from '../ui/CodeBlock';
import CmdTable from '../ui/CmdTable';
import DataTable from '../ui/DataTable';
import Callout from '../ui/Callout';
import { CMD_HEADER, CMD_GROUPS, LANG_TABLE_HEADERS, LANG_TABLE_ROWS } from '../../data/content';

export default function SectionSetup() {
  return (
    <Section id="sec-setup" label="05" title="사전 준비 & npm 명령어">
      <Reveal as="h3">필수 설치 항목</Reveal>
      <div className="card-row">
        <Reveal className="card">
          <div className="card-head">Node.js</div>
          <p>
            JavaScript를 브라우저 밖에서 실행할 수 있게 해주는 런타임입니다. React 개발 환경의
            기반이 되며, npm(Node Package Manager)이 함께 설치됩니다.
          </p>
          <p><strong>설치 확인</strong></p>
          <CodeBlock label="Terminal" code={'node -v\nnpm -v'} />
          <p className="note">공식 사이트: nodejs.org — LTS 버전 권장</p>
        </Reveal>
      </div>

      <Reveal as="h3">프로젝트 생성 — Vite</Reveal>
      <Reveal as="p">
        2024년 기준 React 공식 문서에서 권장하는 빌드 도구는 <strong>Vite</strong>입니다.
        Create React App(CRA)은 더 이상 적극 권장되지 않습니다.
      </Reveal>

      <Reveal>
        <CmdTable header={CMD_HEADER} groups={CMD_GROUPS} />
      </Reveal>

      <Reveal as="h3">언어 선택 옵션 — JavaScript vs TypeScript</Reveal>
      <Reveal>
        <DataTable headers={LANG_TABLE_HEADERS} rows={LANG_TABLE_ROWS} />
      </Reveal>

      <Reveal>
        <Callout variant="mint" title="수업 기준:">
          이 과목에서는 <strong>react</strong> 템플릿(JavaScript)을 사용합니다.
          TypeScript는 별도 심화 과정에서 다룹니다.
        </Callout>
      </Reveal>
    </Section>
  );
}
