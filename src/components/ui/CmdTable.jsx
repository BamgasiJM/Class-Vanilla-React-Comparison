import { Fragment } from 'react';
import CodeBlock from './CodeBlock';

/**
 * 명령어 표. 그룹(섹션 제목) 단위로 명령어/설명 행을 렌더링합니다.
 *   header = ['명령어', '설명']
 *   groups = [{ title, rows: [{ cmd, desc }] }]
 */
export default function CmdTable({ header, groups }) {
  return (
    <div className="cmd-table">
      <div className="cmd-row cmd-header">
        <span>{header[0]}</span>
        <span>{header[1]}</span>
      </div>

      {groups.map((group) => (
        <Fragment key={group.title}>
          <div className="cmd-section-title">{group.title}</div>
          {group.rows.map((row, i) => (
            <div className="cmd-row" key={i}>
              <CodeBlock inline code={row.cmd} />
              <span>{row.desc}</span>
            </div>
          ))}
        </Fragment>
      ))}
    </div>
  );
}
