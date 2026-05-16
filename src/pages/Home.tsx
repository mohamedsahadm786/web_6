import ReviewsTicker from '@/sections/ReviewsTicker';
import Hero from '@/sections/Hero';
import FeatureTrio from '@/sections/FeatureTrio';
import StatsBand from '@/sections/StatsBand';
import CatalogPreview from '@/sections/CatalogPreview';
import ImageBand from '@/sections/ImageBand';
import CategorySplit from '@/sections/CategorySplit';
import Testimonials from '@/sections/Testimonials';
import FaqSection from '@/sections/FaqSection';
import Newsletter from '@/sections/Newsletter';
import ContactCTA from '@/sections/ContactCTA';

export default function Home() {
  return (
    <>
      <ReviewsTicker />
      <Hero />
      <FeatureTrio />
      <div className="section-pad pt-12">
        <StatsBand />
      </div>
      <CatalogPreview />
      <ImageBand
        slot="about/video"
        eyebrow="Inside the lab"
        title="Synthesised, verified, sealed."
        text="Every ALLUVI batch moves through cGMP synthesis, independent HPLC and mass-spectrometry, and insulated cold-chain packaging — documented end to end."
        cta={{ label: 'Our quality process', to: '/about' }}
        label="Lab process"
      />
      <CategorySplit />
      <ImageBand
        slot="extra/E_3"
        eyebrow="Research-grade supply"
        title="From Dubai Science Park to your bench."
        text="Pen-calibrated dosing, batch certificates and a research-literate team — built so your results stay reproducible across every study."
        cta={{ label: 'Browse peptides', to: '/shop' }}
        label="ALLUVI supply"
      />
      <Testimonials />
      <FaqSection />
      <Newsletter />
      <ContactCTA />
    </>
  );
}
