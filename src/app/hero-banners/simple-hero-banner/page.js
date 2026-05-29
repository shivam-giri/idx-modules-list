import SimpleHeroBanner from '@/components/hero-banners/SimpleHeroBanner';

export default function SimpleHeroBannerPage() {
  return (
    <>
      <div className="py-4 bg-light text-center border-bottom">
        <h2>Variation: Default</h2>
      </div>
      <SimpleHeroBanner variant="default" />

      <div className="py-4 bg-light text-center border-bottom border-top mt-5">
        <h2>Variation: Center</h2>
        <p className="text-muted">Uses the <code>simple-hero-banner--center</code> modifier class triggered by the CMS prop <code>variant="center"</code>.</p>
      </div>
      <SimpleHeroBanner variant="center" />
    </>
  );
}
