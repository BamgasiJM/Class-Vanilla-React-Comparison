import Section from '../Section';
import Reveal from '../Reveal';
import { TermList } from '../ui/Card';
import FileTree from '../ui/FileTree';
import Callout from '../ui/Callout';
import { REACT_CONCEPTS, REACT_TREE } from '../../data/content';

export default function SectionReactDef() {
  return (
    <Section id="sec-react-def" label="02" title="React 방식의 정의 & 파일 구조">
      <Reveal as="p" className="lead">
        React는 Facebook(현 Meta)이 2013년 발표한 UI 구축 JavaScript 라이브러리입니다.
        컴포넌트 단위로 UI를 분리하고, 상태 변화에 따라 UI가 자동으로 반응(React)하도록 설계되었습니다.
      </Reveal>

      <div className="card-row">
        <Reveal className="card">
          <div className="card-head">핵심 개념</div>
          <TermList items={REACT_CONCEPTS} />
        </Reveal>
      </div>

      <Reveal as="h3">Vite 기반 React 프로젝트 파일 구조</Reveal>
      <Reveal as="p">
        현재 표준적으로 사용되는 <strong>Vite + React</strong> 조합의 폴더 구조입니다.
      </Reveal>
      <Reveal>
        <FileTree items={REACT_TREE} large />
      </Reveal>

      <Reveal>
        <Callout variant="mint" title="src/ 폴더가 핵심입니다.">
          실제 개발 작업은 대부분 src/ 안에서 이루어지며, 빌드 결과물은 dist/ 폴더에 생성됩니다.
        </Callout>
      </Reveal>
    </Section>
  );
}
