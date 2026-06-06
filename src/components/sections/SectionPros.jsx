import Section from '../Section';
import Reveal from '../Reveal';
import { PROS } from '../../data/content';

export default function SectionPros() {
  return (
    <Section id="sec-pros" label="03" title="React 방식의 장점">
      <div className="pros-grid">
        {PROS.map((pro, i) => (
          <Reveal as="article" className="pro-card" key={pro.num} delay={(i % 3) * 80}>
            <div className="pro-number accent-mint">{pro.num}</div>
            <h4>{pro.title}</h4>
            <p>{pro.desc}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
