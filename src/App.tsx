import { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, Shield, Award, Archive, Truck, Instagram, Twitter } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const products = [
    {
      id: 'FS-1978-RIV',
      name: 'River Plate 1978',
      edition: '034/100',
      description: 'Original home kit from the championship season. Heavy cotton weave, hand-stitched crest.',
      price: '$485',
      image: 'https://images.pexels.com/photos/3908965/pexels-photo-3908965.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 'FS-1982-BOK',
      name: 'Boca Juniors 1982',
      edition: '012/050',
      description: 'Away shirt, rare blue variant. Stadium-worn provenance, faint pitch marks preserved.',
      price: '$720',
      image: 'https://images.pexels.com/photos/3661379/pexels-photo-3661379.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 'FS-1986-ARG',
      name: 'Argentina 1986',
      edition: '001/025',
      description: 'World Cup final replica. Number 10 heat-pressed. Archive-grade preservation.',
      price: '$1,200',
      image: 'https://images.pexels.com/photos/4772477/pexels-photo-4772477.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  const heritage = [
    { year: '1978', event: 'First archive established in Buenos Aires' },
    { year: '1986', event: 'Acquired inaugural World Cup collection' },
    { year: '1994', event: 'Partnership with South American clubs begins' },
    { year: '2018', event: 'Ferro Sport launched for collectors worldwide' }
  ];

  return (
    <div className="min-h-screen bg-carbon">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrollY > 50 ? 'bg-carbon/95 backdrop-blur-sm border-b border-oro-viejo/20' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            <a href="#" className="font-display text-3xl text-oro-viejo tracking-wider">
              FERRO SPORT
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-12">
              <a href="#collection" className="text-marfil/80 hover:text-oro-viejo transition-colors font-mono text-sm tracking-wider">
                COLLECTION
              </a>
              <a href="#heritage" className="text-marfil/80 hover:text-oro-viejo transition-colors font-mono text-sm tracking-wider">
                HERITAGE
              </a>
              <a href="#archive" className="text-marfil/80 hover:text-oro-viejo transition-colors font-mono text-sm tracking-wider">
                ARCHIVE
              </a>
              <a href="#contact" className="text-marfil/80 hover:text-oro-viejo transition-colors font-mono text-sm tracking-wider">
                CONTACT
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-oro-viejo"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden absolute top-20 left-0 right-0 bg-carbon/98 backdrop-blur-sm border-b border-oro-viejo/20 transition-all duration-300 ${
            isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
          }`}
        >
          <div className="flex flex-col px-6 py-8 gap-6">
            <a href="#collection" className="text-marfil/80 hover:text-oro-viejo transition-colors font-mono text-sm tracking-wider">
              COLLECTION
            </a>
            <a href="#heritage" className="text-marfil/80 hover:text-oro-viejo transition-colors font-mono text-sm tracking-wider">
              HERITAGE
            </a>
            <a href="#archive" className="text-marfil/80 hover:text-oro-viejo transition-colors font-mono text-sm tracking-wider">
              ARCHIVE
            </a>
            <a href="#contact" className="text-marfil/80 hover:text-oro-viejo transition-colors font-mono text-sm tracking-wider">
              CONTACT
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/4772477/pexels-photo-4772477.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt=""
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-carbon via-carbon/80 to-carbon" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-20">
          {/* Crest Badge */}
          <div className="inline-flex items-center justify-center mb-8">
            <div className="relative">
              <Shield className="w-24 h-24 text-oro-viejo" strokeWidth={1} />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-4xl text-oro-viejo">FS</span>
              </div>
            </div>
          </div>

          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl text-marfil tracking-tight mb-6">
            FERRO SPORT
          </h1>

          <p className="font-editorial text-xl md:text-2xl text-oro-viejo mb-12">
            Est. 1978 — Buenos Aires
          </p>

          <p className="font-mono text-lg md:text-xl text-marfil/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            Worn by legends. Revived for collectors.
          </p>

          <div className="font-mono text-sm text-cuero tracking-widest mb-12">
            ARCHIVAL FOOTBALL HERITAGE
          </div>

          <a
            href="#collection"
            className="inline-flex items-center gap-3 bg-oro-viejo text-carbon px-8 py-4 font-display text-lg tracking-wider hover:bg-oro-viejo-light transition-colors group"
          >
            EXPLORE COLLECTION
            <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>

          {/* Serial Number */}
          <div className="mt-16 font-mono text-xs text-marfil/40 tracking-widest">
            ARCHIVE SERIAL: 2024-FS-0847
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="w-px h-16 bg-gradient-to-b from-oro-viejo to-transparent animate-pulse" />
        </div>
      </section>

      {/* Features Bar */}
      <section className="bg-tabaco py-12 border-y border-oro-viejo/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Archive, label: 'Authentic Provenance' },
              { icon: Award, label: 'Archive Grade' },
              { icon: Shield, label: 'Certified Heritage' },
              { icon: Truck, label: 'Secure Delivery' }
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 justify-center lg:justify-start">
                <item.icon className="w-6 h-6 text-oro-viejo" strokeWidth={1.5} />
                <span className="font-mono text-xs md:text-sm text-marfil/80 tracking-wider">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collection Section */}
      <section id="collection" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Section Header */}
          <div className="text-center mb-20">
            <div className="font-mono text-xs text-oro-viejo tracking-widest mb-4">
              001 — FEATURED PIECES
            </div>
            <h2 className="font-display text-5xl md:text-6xl text-marfil tracking-tight mb-6">
              THE COLLECTION
            </h2>
            <p className="font-editorial text-lg text-cuero max-w-xl mx-auto">
              Each piece tells a story of triumph, passion, and the beautiful game
            </p>
          </div>

          {/* Products Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {products.map((product, idx) => (
              <article
                key={product.id}
                className="group bg-carbon-light border border-oro-viejo/20 hover:border-oro-viejo/40 transition-all duration-500"
              >
                {/* Product Image */}
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-carbon via-transparent to-transparent" />

                  {/* Edition Tag */}
                  <div className="absolute top-4 right-4 bg-carbon/90 px-3 py-1 font-mono text-xs text-oro-viejo tracking-wider">
                    {product.edition}
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <div className="serial-stamp text-xs text-cuero mb-2">{product.id}</div>
                  <h3 className="font-display text-2xl text-marfil mb-3 group-hover:text-oro-viejo transition-colors">
                    {product.name}
                  </h3>
                  <p className="font-mono text-sm text-marfil/60 mb-4 leading-relaxed">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-oro-viejo/20">
                    <span className="font-mono text-lg text-oro-viejo">{product.price}</span>
                    <button className="font-mono text-xs text-cuero hover:text-oro-viejo transition-colors flex items-center gap-2 tracking-wider">
                      VIEW DETAILS <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Heritage Timeline */}
      <section id="heritage" className="py-24 lg:py-32 bg-tabaco/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div>
              <div className="font-mono text-xs text-oro-viejo tracking-widest mb-4">
                002 — OUR STORY
              </div>
              <h2 className="font-display text-5xl md:text-6xl text-marfil tracking-tight mb-8">
                HERITAGE
              </h2>
              <p className="font-mono text-sm text-marfil/70 mb-6 leading-relaxed">
                "Ferro" means iron — raw, industrial, durable. It evokes the stadium
                terraces, iron fences, and working-class roots of Latin American football.
                Our archive preserves the pieces that witnessed history.
              </p>
              <p className="font-editorial text-lg text-cuero italic">
                Not nostalgic kitsch — a serious football museum that also sells things.
              </p>
            </div>

            {/* Right Timeline */}
            <div className="space-y-8">
              {heritage.map((item, idx) => (
                <div key={idx} className="flex gap-6 group">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-oro-viejo group-hover:scale-125 transition-transform" />
                    {idx < heritage.length - 1 && (
                      <div className="w-px flex-1 bg-oro-viejo/30 mt-2" />
                    )}
                  </div>
                  <div className="pb-8">
                    <div className="font-display text-3xl text-oro-viejo mb-1">{item.year}</div>
                    <div className="font-mono text-sm text-marfil/70">{item.event}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Archive Banner */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/3908965/pexels-photo-3908965.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt=""
            className="w-full h-full object-cover opacity-20 grayscale"
          />
          <div className="absolute inset-0 bg-carbon/70" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <div className="inline-block aged-paper px-8 py-2 mb-8">
            <span className="font-mono text-xs text-carbon tracking-widest">ARCHIVAL CERTIFICATE</span>
          </div>

          <h2 className="font-display text-5xl md:text-7xl text-marfil tracking-tight mb-8">
            EVERY PIECE<br />HAS A STORY
          </h2>

          <p className="font-mono text-lg text-marfil/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            Each item in our collection comes with full provenance documentation,
            hand-numbered certificates, and museum-grade preservation materials.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <div className="px-6 py-4 border border-oro-viejo/40">
              <div className="font-display text-4xl text-oro-viejo mb-1">500+</div>
              <div className="font-mono text-xs text-marfil/60 tracking-wider">ARCHIVE PIECES</div>
            </div>
            <div className="px-6 py-4 border border-oro-viejo/40">
              <div className="font-display text-4xl text-oro-viejo mb-1">46</div>
              <div className="font-mono text-xs text-marfil/60 tracking-wider">YEARS OF HISTORY</div>
            </div>
            <div className="px-6 py-4 border border-oro-viejo/40">
              <div className="font-display text-4xl text-oro-viejo mb-1">12</div>
              <div className="font-mono text-xs text-marfil/60 tracking-wider">COUNTRIES</div>
            </div>
          </div>
        </div>
      </section>

      {/* Archive/Newsletter Section */}
      <section id="archive" className="py-24 lg:py-32 bg-carbon-light">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-2xl mx-auto text-center">
            <div className="font-mono text-xs text-oro-viejo tracking-widest mb-4">
              003 — STAY INFORMED
            </div>
            <h2 className="font-display text-5xl text-marfil tracking-tight mb-6">
              JOIN THE ARCHIVE
            </h2>
            <p className="font-mono text-sm text-marfil/70 mb-8 leading-relaxed">
              Receive early access to new acquisitions, archive stories, and
              collector-only releases.
            </p>

            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="collector@email.com"
                className="flex-1 px-4 py-3 bg-carbon border border-oro-viejo/30 text-marfil font-mono text-sm placeholder:text-marfil/40 focus:border-oro-viejo focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-oro-viejo text-carbon font-display text-sm tracking-wider hover:bg-oro-viejo-light transition-colors whitespace-nowrap"
              >
                SUBSCRIBE
              </button>
            </form>

            <p className="font-mono text-xs text-marfil/40 mt-4">
              No spam. Unsubscribe anytime. We respect your privacy.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-tabaco py-16 border-t border-oro-viejo/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-8 h-8 text-oro-viejo" strokeWidth={1} />
                <span className="font-display text-2xl text-oro-viejo tracking-wider">FERRO SPORT</span>
              </div>
              <p className="font-editorial text-base text-cuero italic mb-6">
                Worn by legends. Revived for collectors.
              </p>
              <p className="font-mono text-sm text-marfil/60 leading-relaxed">
                Est. 1978 — Buenos Aires, Argentina<br />
                Authentic archival football heritage.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <div className="font-mono text-xs text-oro-viejo tracking-widest mb-4">NAVIGATE</div>
              <div className="space-y-3">
                <a href="#collection" className="block font-mono text-sm text-marfil/70 hover:text-oro-viejo transition-colors">Collection</a>
                <a href="#heritage" className="block font-mono text-sm text-marfil/70 hover:text-oro-viejo transition-colors">Heritage</a>
                <a href="#archive" className="block font-mono text-sm text-marfil/70 hover:text-oro-viejo transition-colors">Archive</a>
                <a href="#" className="block font-mono text-sm text-marfil/70 hover:text-oro-viejo transition-colors">Authentication</a>
              </div>
            </div>

            {/* Contact */}
            <div>
              <div className="font-mono text-xs text-oro-viejo tracking-widest mb-4">CONNECT</div>
              <div className="space-y-3">
                <a href="#" className="flex items-center gap-2 font-mono text-sm text-marfil/70 hover:text-oro-viejo transition-colors">
                  <Instagram size={16} /> @ferrosport
                </a>
                <a href="#" className="flex items-center gap-2 font-mono text-sm text-marfil/70 hover:text-oro-viejo transition-colors">
                  <Twitter size={16} /> @ferrosport
                </a>
                <a href="#" className="block font-mono text-sm text-marfil/70 hover:text-oro-viejo transition-colors">
                  archive@ferrosport.com
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-oro-viejo/20 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="font-mono text-xs text-marfil/40 tracking-wider">
              2024 FERRO SPORT. ALL RIGHTS RESERVED.
            </div>
            <div className="font-mono text-xs text-marfil/40 tracking-wider">
              SITE SERIAL: FS-2024-V1.0
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
