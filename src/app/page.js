import Link from 'next/link';

export default function Home() {
  return (
    <div className="container py-5">
      <header className="mb-5 pb-4 border-bottom">
        <h1 className="display-4 fw-bold">IDX UI Modules Library</h1>
        <p className="lead text-muted">A collection of converted Next.js + Bootstrap UI components.</p>
      </header>

      <div className="row g-4">
        {/* Hero Banners */}
        <div className="col-md-6">
          <div className="card h-100 shadow-sm border-0">
            <div className="card-header bg-primary text-white fw-semibold">
              Hero Banners
            </div>
            <ul className="list-group list-group-flush">
              <li className="list-group-item">
                <Link href="/hero-banners/simple-hero-banner" className="text-decoration-none">Simple Hero Banner</Link>
              </li>
              <li className="list-group-item">
                <Link href="/hero-banners/carousel-banner" className="text-decoration-none">Carousel Banner</Link>
              </li>
              <li className="list-group-item">
                <Link href="/hero-banners/carousel-banner-share-price" className="text-decoration-none">Carousel Banner With Share Price</Link>
              </li>
              <li className="list-group-item">
                <Link href="/hero-banners/carousel-banner-thumbnails" className="text-decoration-none">Carousel Banner with Thumbnails</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Page Banners */}
        <div className="col-md-6">
          <div className="card h-100 shadow-sm border-0">
            <div className="card-header bg-success text-white fw-semibold">
              Page Banners
            </div>
            <ul className="list-group list-group-flush">
              <li className="list-group-item">
                <Link href="/page-banners/simple-page-banner" className="text-decoration-none">Simple Page Banner</Link>
              </li>
              <li className="list-group-item">
                <Link href="/page-banners/full-width-page-banner" className="text-decoration-none">Full Width Page Banner</Link>
              </li>
              <li className="list-group-item">
                <Link href="/page-banners/simple-page-banner-image" className="text-decoration-none">Simple Page Banner with Image</Link>
              </li>
              <li className="list-group-item">
                <Link href="/page-banners/tall-full-width-page-banner" className="text-decoration-none">Tall Full Width Page Banner</Link>
              </li>
              <li className="list-group-item">
                <Link href="/page-banners/image-banner-page-title" className="text-decoration-none">Image Banner with Page Title</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
