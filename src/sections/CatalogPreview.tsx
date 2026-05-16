import { Link } from 'react-router-dom';
import SectionHeading from '@/components/SectionHeading';
import ProductGrid from '@/components/ProductGrid';
import Reveal from '@/components/Reveal';
import { IconArrow } from '@/components/icons';

/** Home catalogue section — "Research Peptides For Sale". */
export default function CatalogPreview() {
  return (
    <section id="catalog" className="section-pad">
      <div className="shell">
        <div className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="The Catalogue"
            title={
              <>
                Research peptides <span className="text-grad">for sale</span>
              </>
            }
            intro="Every ALLUVI compound is pen-calibrated, cGMP-synthesised and released against independent analytics."
          />
          <Reveal delay={0.15}>
            <Link to="/shop" className="btn btn-ghost shrink-0">
              View full catalogue <IconArrow className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <ProductGrid />
      </div>
    </section>
  );
}
