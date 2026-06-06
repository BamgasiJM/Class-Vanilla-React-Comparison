import Section from '../Section';
import Reveal from '../Reveal';
import CodeBlock from '../ui/CodeBlock';
import FileTree from '../ui/FileTree';
import Callout from '../ui/Callout';
import {
  GITIGNORE_CODE,
  DIST_TREE,
  GIT_CODE,
  VERCEL_BUILD_CODE,
} from '../../data/content';

export default function SectionDeploy() {
  return (
    <Section id="sec-deploy" label="06" title="Vercel 배포 과정">
      <Reveal as="p" className="lead">
        Vercel은 프론트엔드 프로젝트를 무료로 배포할 수 있는 호스팅 플랫폼입니다.
        GitHub 저장소와 연동하면 push할 때마다 자동 배포됩니다.
      </Reveal>

      <Reveal as="h3">1단계 — .gitignore 설정</Reveal>
      <Reveal as="p">
        버전 관리에서 제외할 파일과 폴더를 명시합니다. Vite 프로젝트 생성 시 자동으로 만들어지지만
        내용을 확인하세요.
      </Reveal>
      <Reveal>
        <CodeBlock label=".gitignore" code={GITIGNORE_CODE} />
      </Reveal>
      <Reveal>
        <Callout variant="pink" title="주의:">
          node_modules/ 와 dist/ 는 반드시 .gitignore에 포함해야 합니다. node_modules는 수만 개의
          파일로 구성되어 GitHub 업로드가 불가능하며, dist는 Vercel이 직접 빌드하기 때문에 올릴
          필요가 없습니다.
        </Callout>
      </Reveal>

      <Reveal as="h3">2단계 — dist 폴더 이해</Reveal>
      <Reveal as="p">
        <code>npm run build</code>를 실행하면 Vite가 src/ 안의 모든 파일을 번들링하여{' '}
        <strong>dist/</strong> 폴더에 출력합니다.
      </Reveal>
      <Reveal>
        <FileTree items={DIST_TREE} />
      </Reveal>
      <Reveal as="p" className="note">
        파일명의 해시(Dz2l9kqX 등)는 캐시 무효화를 위해 빌드마다 변경됩니다.
      </Reveal>

      <Reveal as="h3">3단계 — GitHub에 올리기</Reveal>
      <Reveal>
        <CodeBlock label="Terminal — Git 초기화 및 업로드" code={GIT_CODE} />
      </Reveal>

      <Reveal as="h3">4단계 — Vercel 연동 및 배포</Reveal>
      <div className="step-list">
        <Reveal className="step">
          <div className="step-num">1</div>
          <div className="step-body">
            <strong>vercel.com</strong> 접속 후 GitHub 계정으로 로그인합니다.
          </div>
        </Reveal>
        <Reveal className="step">
          <div className="step-num">2</div>
          <div className="step-body">
            <strong>New Project</strong> 클릭 후 GitHub 저장소 목록에서 해당 저장소를 선택합니다.
          </div>
        </Reveal>
        <Reveal className="step">
          <div className="step-num">3</div>
          <div className="step-body">
            빌드 설정을 확인합니다. Vite + React는 자동으로 감지됩니다.
            <CodeBlock
              label="Vercel 빌드 설정 (자동 감지)"
              code={VERCEL_BUILD_CODE}
              style={{ marginTop: '0.75rem' }}
            />
          </div>
        </Reveal>
        <Reveal className="step">
          <div className="step-num">4</div>
          <div className="step-body">
            <strong>Deploy</strong> 버튼을 클릭합니다. 빌드가 완료되면{' '}
            <code>https://my-app.vercel.app</code> 형태의 URL이 발급됩니다.
          </div>
        </Reveal>
        <Reveal className="step">
          <div className="step-num">5</div>
          <div className="step-body">
            이후 <strong>main 브랜치에 git push</strong>할 때마다 Vercel이 자동으로 재빌드하고
            배포합니다.
          </div>
        </Reveal>
      </div>

      <Reveal>
        <Callout variant="mint" title="환경 변수 처리:">
          .env 파일의 변수는 GitHub에 올리지 않습니다. Vercel 대시보드의 Settings &gt; Environment
          Variables에서 직접 입력해야 합니다. React에서는 변수명 앞에 <code>VITE_</code> 접두사를
          붙여야 클라이언트에서 접근 가능합니다.
        </Callout>
      </Reveal>
    </Section>
  );
}
