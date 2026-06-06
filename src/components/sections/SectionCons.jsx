import Section from '../Section';
import Reveal from '../Reveal';
import { CONS } from '../../data/content';

export default function SectionCons() {
  return (
    <Section id="sec-cons" label="04" title="React 방식의 단점">
      <Reveal className="cons-list">
        {CONS.map((con) => (
          <div className="con-item" key={con.tag}>
            <span className="con-tag accent-pink">{con.tag}</span>
            <p>{con.desc}</p>
          </div>
        ))}
      </Reveal>
    </Section>
  );
}
