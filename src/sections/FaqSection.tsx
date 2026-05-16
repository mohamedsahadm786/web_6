import { FAQS } from '@/data/faqs';
import SectionHeading from '@/components/SectionHeading';
import Accordion from '@/components/Accordion';
import Reveal from '@/components/Reveal';
import MoleculeField from '@/components/MoleculeField';
import { IconHeadset } from '@/components/icons';
import { Link } from 'react-router-dom';

/** Home FAQ section. */
export default function FaqSection() {
  return (
    <section id="faq" className="shell section-pad">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionHeading
            eyebrow="Answers"
            title={
              <>
                Questions, <span className="text-grad">answered</span>
              </>
            }
            intro="The essentials on purity, storage, shipping and research use."
          />
          <Reveal delay={0.2}>
            <div className="card-surface relative mt-8 overflow-hidden p-6">
              <MoleculeField interactive={false} density={16000} opacity={0.5} />
              <div className="relative">
                <IconHeadset className="h-7 w-7 text-cyan" />
                <p className="mt-3 font-display text-lg">Still need help?</p>
                <p className="mt-1 text-sm text-ink-soft">
                  Our research team replies within one business day.
                </p>
                <Link to="/contact" className="btn btn-ghost mt-4">
                  Contact ALLUVI
                </Link>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="card-surface px-6 py-2">
            <Accordion items={FAQS} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
