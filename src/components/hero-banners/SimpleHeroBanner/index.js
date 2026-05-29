import './style.css';
import Link from 'next/link';

export default function SimpleHeroBanner({ variant = 'default' }) {
  // Determine if this is the centered variant
  const isCenter = variant === 'center';
  const variantClass = isCenter ? 'simple-hero-banner--center' : '';

  return (
    <section 
      id="simple-hero-banner" 
      className={`simple-hero-banner ${variantClass} position-relative bg-base-1 section-dark animate animate--fade-in-top`} 
      data-component-animation="" 
      data-animate="" 
      data-animation="fade-in-top" 
      data-animation-duration="600" 
      data-animation-delay="300"
    >
      <div 
        className="simple-hero-banner__bg w-100 h-100 animate animate--fade-in" 
        data-animate="" 
        data-animation="fade-in" 
        data-animation-duration="600" 
        data-animation-delay="300"
      >
        <picture>
          <source 
            data-srcset="/images/hero-banners/simple-hero-banner/dummy-1600x800.png" 
            media="(min-width: 992px)" 
            srcSet="/images/hero-banners/simple-hero-banner/dummy-1600x800.png" 
          />
          <source 
            data-srcset="/images/hero-banners/simple-hero-banner/dummy-1600x800.png" 
            media="(min-width: 767px)" 
            srcSet="/images/hero-banners/simple-hero-banner/dummy-1600x800.png" 
          />
          <img 
            className="simple-hero-banner__image-bg w-100 h-100 object-fit-cover lazy entered loaded" 
            data-src="/images/hero-banners/simple-hero-banner/dummy-1600x800.png" 
            alt="Banner image" 
            data-ll-status="loaded" 
            src="/images/hero-banners/simple-hero-banner/dummy-1600x800.png" 
          />
        </picture>
        <noscript>
          <img 
            className="simple-hero-banner__image-bg w-100 h-100 object-fit-cover" 
            src="/images/hero-banners/simple-hero-banner/dummy-1600x800.png" 
            alt="Banner image" 
          />
        </noscript>                
      </div>
      <div className="simple-hero-banner__content h-100 pt-md-2 pb-md-2 pt-md-lg-1 pb-md-lg-1 d-flex align-items-center bg-base-1">
        <div className="container-fluid">
          <div className={`row ${isCenter ? 'justify-content-center' : ''}`}>
            <div className={`col-12 col-md-10 col-xl-8 ${isCenter ? '' : 'offset-md-1'}`}>
              <div className="position-relative z-1">                	
                <div className={`config-text  ${isCenter ? 'text-center' : 'text-start'}`}>
                  <p 
                    className="config-text__section-title section-title color-section mb-sm-3 animate animate--fade-in" 
                    data-animate="" 
                    data-animation="fade-in" 
                    data-animation-duration="600" 
                    data-animation-delay="600"
                  >
                    Add section title here
                  </p>
                  <h1 
                    className="display-lg color-display animate animate--fade-in" 
                    data-animate="" 
                    data-animation="fade-in" 
                    data-animation-duration="600" 
                    data-animation-delay="900"
                  >
                    Simple hero banner
                  </h1>    
                  <p 
                    className="config-text__into-text body-lg mb-sm-3 color-body animate animate--fade-in" 
                    data-animate="" 
                    data-animation="fade-in" 
                    data-animation-duration="600" 
                    data-animation-delay="1000"
                  >
                    Add text here
                  </p>
                  <div 
                    className="config-text__content color-body mb-0 rte text-body body-md animate animate--fade-in" 
                    data-animate="" 
                    data-animation="fade-in" 
                    data-animation-duration="600" 
                    data-animation-delay="1000"
                  >
                    <p>Add content here</p>
                  </div>
                  <div 
                    className={`config-text__cta-wrapper d-flex flex-wrap flex-column flex-sm-row gap-sm-2 mt-sm-2 ${isCenter ? 'justify-content-center' : 'justify-content-start'} animate animate--fade-in`} 
                    data-animate="" 
                    data-animation="fade-in" 
                    data-animation-duration="600" 
                    data-animation-delay="1000"
                  >
                    <Link className="cta cta--primary btn btn-primary" href="/" data-linktype="internal">
                      <span className="cta__label">Link</span>
                      <span className="cta__icon icon-chevron-right" aria-hidden="true"></span>
                    </Link>
                    <Link className="cta cta--tertiary btn btn-outline-primary" href="/" data-linktype="internal">
                      <span className="cta__label">Link 1</span>
                      <span className="cta__icon icon-chevron-right" aria-hidden="true"></span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
