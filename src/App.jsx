import { useEffect, useMemo, useRef, useState } from 'react';
import AnimatedContent from './components/AnimatedContent';
import BorderGlow from './components/BorderGlow';
import CircularCarousel from './components/CircularCarousel';
import GlassSurface from './components/GlassSurface';
import GradientText from './components/GradientText';
import SpecularButton from './components/SpecularButton';
import TechText from './components/TechText';
import heroImage from '../images/mainhero.jpg.jpg';
import alKaramaMap from '../images/al-karama-map.png';

const GOLD = ['#f6ecd0', '#d9b56d', '#b8913f', '#f6ecd0'];
const PHONE = '+971 54 285 2000';
const EMAIL = 'marketing@coreprimeuae.com';

const SERVICES = [
  {
    tag: 'Planning',
    title: 'Marketing Management',
    img: 'a team planning session or a campaign calendar on a screen.',
    summary: 'Plan campaigns and coordinate promotional activities around your business goals.',
    text: 'We plan and coordinate promotional activities in line with your business objectives.',
    list: ['Campaign planning', 'Audience outreach', 'Coordination of marketing materials']
  },
  {
    tag: 'Online',
    title: 'Digital Marketing',
    img: 'a phone showing a real social post you produced.',
    summary: 'Share updates, promote services and engage audiences through digital channels.',
    text: 'Social media content and digital campaigns that share information, promote your services and engage audiences online.'
  },
  {
    tag: 'Message',
    title: 'Public Relations and Communication',
    img: 'a press-style photo, an event, or a branded statement graphic.',
    summary: 'Keep business messaging clear and consistent across channels.',
    text: 'Clear business communication that keeps your presentation consistent across every channel.',
    list: ['Brand messaging', 'Stakeholder engagement', 'Consistent presentation']
  },
  {
    tag: 'Creative',
    title: 'Design Services',
    img: 'a bright flat-lay of layouts, brochures and brand materials.',
    summary: 'Create branded layouts for advertisements, social media and company materials.',
    text: 'Creative layouts for advertisements, social media, company materials and other promotional communications, shaped around your brand and campaign brief.'
  },
  {
    tag: 'Institutions',
    title: 'Education Marketing',
    img: 'a campus or student-fair photo (use images the institution has approved).',
    summary: 'Promote institution-approved information and support student outreach.',
    text: 'Promotional campaigns and student outreach for educational institutions. This can include sharing institution-approved information and connecting interested students with the institution’s representatives.',
    note: 'Admissions decisions, eligibility assessments and academic guidance remain the responsibility of each institution.'
  },
  {
    tag: 'Support',
    title: 'Facilities Management Support',
    img: 'a clean, professional photo of a managed facility, with permission.',
    summary: 'Coordinate facilities-related requirements to an agreed scope.',
    text: 'Coordination and support for facilities-related requirements, tailored to the agreed scope and the needs of each client.'
  }
];

const SECTORS = [
  ['Businesses', 'Any industry, any stage'],
  ['Institutions', 'Clear, professional presentation'],
  ['Organisations', 'Stronger audience connections'],
  ['Educational institutions', 'Campaigns and student outreach'],
  ['Universities', 'Institution-approved information'],
  ['Colleges', 'Visibility with the right audience']
];

const FAQS = [
  ['How do we get started?', 'Contact us with a brief overview of your organisation, objectives and the support you need. We can discuss the scope, priorities and next steps before agreeing on the work.'],
  ['Which industries can you support?', 'Our services can suit businesses and organisations across different sectors, including educational institutions. We discuss your audience and objectives to identify a suitable approach.'],
  ['How long does a campaign take to plan?', 'Timing depends on the campaign’s scope, deliverables, approvals and available information. Once we understand your requirements, we can discuss a practical schedule.']
];

function art(i, label) {
  const g = '#d9b56d';
  const shapes = [
    Array.from({ length: 7 }, (_, k) => `<circle cx="300" cy="110" r="${30 + k * 34}" fill="none" stroke="${g}" stroke-opacity="${0.55 - k * 0.07}" stroke-width="1.5"/>`).join(''),
    Array.from({ length: 14 }, (_, k) => `<line x1="${-60 + k * 38}" y1="420" x2="${180 + k * 38}" y2="0" stroke="${g}" stroke-opacity="0.3" stroke-width="1.5"/>`).join(''),
    Array.from({ length: 36 }, (_, k) => `<circle cx="${50 + (k % 6) * 60}" cy="${50 + Math.floor(k / 6) * 60}" r="${k % 7 === 0 ? 6 : 2.5}" fill="${g}" fill-opacity="${k % 7 === 0 ? 0.9 : 0.4}"/>`).join(''),
    Array.from({ length: 6 }, (_, k) => `<path d="M-20 ${330 - k * 36} Q 100 ${250 - k * 36} 200 ${330 - k * 36} T 420 ${330 - k * 36}" fill="none" stroke="${g}" stroke-opacity="${0.6 - k * 0.08}" stroke-width="1.6"/>`).join(''),
    Array.from({ length: 6 }, (_, k) => `<rect x="${230 - k * 36}" y="${60 + k * 30}" width="${170 + k * 20}" height="${170 + k * 20}" fill="none" stroke="${g}" stroke-opacity="${0.55 - k * 0.07}" stroke-width="1.5" transform="rotate(${k * 6} 300 200)"/>`).join(''),
    Array.from({ length: 6 }, (_, k) => `<path d="M${40 + k * 12} 400 A ${340 - k * 40} ${340 - k * 40} 0 0 1 400 ${40 + k * 12}" fill="none" stroke="${g}" stroke-opacity="${0.6 - k * 0.08}" stroke-width="1.6"/>`).join('')
  ][i % 6];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1d2c52"/><stop offset="1" stop-color="#0b1530"/></linearGradient></defs>${shapes}<text x="28" y="364" font-family="Plus Jakarta Sans, Arial, sans-serif" font-weight="800" font-size="30" fill="#f6ecd0">${label}</text></svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

/* Image slots are retained for the company to add approved photography and portfolio assets. */
const PAGES = ['home', 'services', 'about', 'approach', 'faqs', 'contact'];
const readPage = () => {
  const h = (window.location.hash || '').replace('#', '');
  return PAGES.includes(h) ? h : 'home';
};
const go = name => { window.location.hash = name; };

function Slot({ src, alt = '', ratio = '16 / 9', label, tip, round = false, className = '' }) {
  if (src) return <img className={'slot-img ' + className} src={src} alt={alt} style={{ aspectRatio: ratio }} />;
  return (
    <figure className={'slot ' + className} style={{ aspectRatio: ratio, borderRadius: round ? '999px' : undefined }}>
      <span className="slot-tag">CorePrime</span>
      <strong>{label?.replace(/ image$/i, '')}</strong>
    </figure>
  );
}

function TextSlot({ title, sample }) {
  return (
    <div className="tslot">
      <h3>{title}</h3>
      <p>{sample}</p>
    </div>
  );
}

function ServiceCard({ s }) {
  return (
    <div className="bg-wrap">
      <BorderGlow backgroundColor="#101b38" glowColor="40 62 70" colors={['#f6ecd0', '#d9b56d', '#8aa4e6']} borderRadius={22} glowRadius={36}>
        <div className="card">
          <Slot ratio="16 / 9" label={s.title + ' image'} tip={s.img} className="in-card" />
          <span className="tag">{s.tag}</span>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
          {s.list && <ul>{s.list.map(x => <li key={x}>{x}</li>)}</ul>}
          {s.note && <p className="note">{s.note}</p>}
        </div>
      </BorderGlow>
    </div>
  );
}

function Cta() {
  return (
    <section className="band">
      <div className="wrap">
        <div className="cta-band">
          <div className="about-copy">
            <span className="label">Let’s connect</span>
            <h2 className="section-title">Ready to talk about your goals?</h2>
            <p className="lead">We would be pleased to learn about your organisation and discuss how CorePrime can support your work.</p>
          </div>
          <a className="ghost" href="#contact">Contact CorePrime</a>
        </div>
      </div>
    </section>
  );
}

function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <h1>
            <span>CorePrime Marketing Management</span>
            <GradientText className="l2" colors={GOLD} animationSpeed={9} variant="linear" glow={0.25}>
              Connecting brands, people and opportunities
            </GradientText>
          </h1>
          <p className="lead">
            Established in Dubai in 2020, CorePrime is expanding with its new Marketing Management division. We help businesses and organisations
            communicate with clarity through practical marketing, public relations, digital communication and creative design support.
          </p>
          <div className="hero-media">
            <div className="hero-actions">
              <SpecularButton size="lg" radius={999} lineColor="#f6ecd0" baseColor="#d9b56d" tint="#d9b56d" tintOpacity={0.1} textColor="#f6ecd0" autoAnimate onClick={() => go('contact')}>
                Discuss your goals
              </SpecularButton>
              <button type="button" className="ghost" onClick={() => go('services')}>Our services</button>
            </div>
            <Slot src={heroImage} alt="Dubai skyline at dusk" ratio="21 / 9" label="Hero photo" tip="a real photo of the CorePrime team at work, or a well-lit Dubai skyline shot. Wide, 2400 px or more across, with the subject toward the centre." className="hero-slot" />
          </div>
          <div className="hero-context">
            <div className="hero-context-origin">
              <span className="label">CorePrime established</span>
              <strong>2020</strong>
              <span>Dubai, UAE</span>
            </div>
            <div className="hero-context-division">
              <span className="label">A new division</span>
              <h2>Marketing Management</h2>
              <p>Bringing marketing, communication and creative support together for businesses and organisations.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap about-grid">
          <AnimatedContent distance={40} duration={0.7} trigger="mount">
            <div className="about-copy">
              <span className="label">Who we are</span>
              <h2 className="section-title">A story to tell and an audience to reach</h2>
              <p className="lead">
                Our role is to help communicate that story clearly, present services professionally and build stronger connections with the people who matter to the business.
              </p>
              <div><a className="ghost" href="#about">About CorePrime</a></div>
            </div>
          </AnimatedContent>
          <div className="glass-wrap">
            <GlassSurface width="100%" height="auto" borderRadius={28} backgroundOpacity={0.08} displace={0.5} distortionScale={-120}>
              <div className="quote">
                <span className="label">In our words</span>
                <p>Every organisation has a story to tell and an audience it wants to reach.</p>
              </div>
            </GlassSurface>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="section-head">
            <span className="label">Services</span>
            <h2 className="section-title">Six ways we support your organisation</h2>
          </div>
          <div className="service-directory">
            {SERVICES.map((s, index) => (
              <a key={s.title} className="service-directory-item" href="#services">
                <span className="service-number">{String(index + 1).padStart(2, '0')}</span>
                <span className="service-copy">
                  <strong className="service-name">{s.title}</strong>
                  <span className="service-summary">{s.summary}</span>
                </span>
                <span className="service-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="section-head">
            <span className="label">Getting started</span>
            <h2 className="section-title">A practical way to begin</h2>
            <p className="lead">Start with what you want to achieve. We’ll discuss your audience and priorities, then agree on a clear scope and suitable next steps.</p>
          </div>
          <div className="gallery">
            {[
              ['Tell us your goals', 'Share what you are launching, promoting or looking to improve.'],
              ['Agree the scope', 'Choose the services and deliverables that fit your priorities.'],
              ['Plan the next steps', 'Set a practical schedule and confirm what information is needed.']
            ].map(([title, description]) => (
              <div key={title} className="gal-item">
                <strong>{title}</strong>
                <span className="muted">{description}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="section-head">
            <span className="label">What to expect</span>
            <h2 className="section-title">Clear communication from the start</h2>
          </div>
          <div className="preview">
            {[
              ['A clear brief', 'We begin by understanding your goals, audience and priorities.'],
              ['Agreed deliverables', 'The scope, responsibilities and timing are discussed before work begins.'],
              ['Practical coordination', 'We keep communication straightforward as the work progresses.']
            ].map(([title, description]) => (
              <div key={title} className="preview-item">
                <strong>{title}</strong>
                <span className="muted">{description}</span>
              </div>
            ))}
          </div>
          
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <TextSlot title="Built around client needs" sample="Every organisation has different goals, audiences and priorities. CorePrime aims to understand those needs first, then coordinate marketing and communication support to fit the brief." />
        </div>
      </section>
      <Cta />
    </>
  );
}

function Services() {
  const sectorItems = useMemo(
    () => SECTORS.map(([title, subtitle], i) => ({ src: art(i, title), alt: title, title, subtitle })),
    []
  );
  return (
    <>
      <section className="band page-top">
        <div className="wrap">
          <div className="section-head">
            <span className="label">Services</span>
            <h1 className="section-title big">Six ways we support your organisation</h1>
          </div>
          <AnimatedContent distance={50} duration={0.7} stagger={0.08} trigger="mount">
            <div className="grid">{SERVICES.map(s => <ServiceCard key={s.title} s={s} />)}</div>
          </AnimatedContent>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="section-head">
            <span className="label">Who we support</span>
            <h2 className="section-title">Adapted to each organisation’s objectives and audience</h2>
            <p className="lead">
              Our services are designed for businesses, institutions and organisations at different stages, including educational institutions, universities and colleges. We can discuss which services best fit your audience and objectives.
            </p>
          </div>
          <div className="carousel-stage">
            <span className="blob b1" aria-hidden="true" />
            <span className="blob b2" aria-hidden="true" />
            <div className="carousel">
            <CircularCarousel items={sectorItems} preset="cylinder" intro="rise" cardWidth={280} gap={110} aspectRatio={1} speed={8} captions innerShade={0.15} fadeColor="#16244a" cornerRadius={18} />
            </div>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="section-head">
            <span className="label">Sample deliverables</span>
            <h2 className="section-title">What our work can look like</h2>
            <p className="lead">Deliverables are shaped around the brief and may include digital content, advertising layouts, brochures and campaign graphics. Final formats and quantities are agreed with each client.</p>
          </div>
          <div className="gallery four">
            {['Social media post', 'Advertisement layout', 'Company brochure', 'Campaign banner'].map(t => (
              <Slot key={t} ratio="1 / 1" label={t} tip="a clean mock-up or a real example, shown at full size and in the client’s own colours." />
            ))}
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}

function About() {
  return (
    <>
      <section className="band page-top">
        <div className="wrap about-overview">
          <div className="section-head">
            <span className="label">About CorePrime</span>
            <h1 className="section-title big">Established in Dubai in 2020</h1>
            <p className="lead">CorePrime is expanding with a new Marketing Management division, supporting businesses and organisations with marketing, public relations, digital communication and creative design.</p>
          </div>
          <div className="about-purpose">
            <span className="label">Our purpose</span>
            <h2 className="section-title">Clear communication. Meaningful connections.</h2>
            <p className="lead">We aim to help organisations communicate clearly, strengthen their visibility and build meaningful connections. Our work is guided by clarity, integrity, practical creativity and responsibility in the information we share.</p>
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}

function Approach() {
  return (
    <>
      <section className="band page-top">
        <div className="wrap approach">
          <AnimatedContent distance={40} duration={0.7} trigger="mount">
            <div className="about-copy">
              <span className="label">Our approach</span>
              <h1 className="section-title big">Start with your goals, then plan what fits</h1>
              <p className="lead">
                Whether you are introducing a new service, strengthening your online presence or promoting your organisation, we work to keep the message clear and consistent.
              </p>
            </div>
          </AnimatedContent>
          <ol className="approach-steps">
            <li>
              <span className="approach-number">01</span>
              <div>
                <h2>Understand your organisation</h2>
                <p>We learn about your goals and the audience you want to reach.</p>
              </div>
            </li>
            <li>
              <span className="approach-number">02</span>
              <div>
                <h2>Plan practical activities</h2>
                <p>We shape marketing and communication support to fit your needs.</p>
              </div>
            </li>
            <li>
              <span className="approach-number">03</span>
              <div>
                <h2>Keep your message consistent</h2>
                <p>We help you communicate clearly as you promote your organisation or services.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>
      <Cta />
    </>
  );
}

function Faqs() {
  return (
    <>
      <section className="band page-top">
        <div className="wrap">
          <div className="section-head">
            <span className="label">FAQs</span>
            <h1 className="section-title big">Frequently asked questions</h1>
          </div>
          <div className="faq">
            {FAQS.map(([question, answer]) => <TextSlot key={question} title={question} sample={answer} />)}
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}

function Contact() {
  const [copied, setCopied] = useState('');
  const copiedTimer = useRef(null);
  useEffect(() => () => clearTimeout(copiedTimer.current), []);
  const copy = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(`${label} copied`);
    } catch {
      setCopied(`Could not copy ${label.toLowerCase()}. Select and copy it manually.`);
    }
    clearTimeout(copiedTimer.current);
    copiedTimer.current = setTimeout(() => setCopied(''), 2500);
  };
  return (
    <section className="band page-top">
      <div className="wrap contact-grid">
        <AnimatedContent distance={40} duration={0.7} trigger="mount">
          <div className="about-copy">
            <span className="label">Let’s connect</span>
            <h1 className="section-title big">Tell us about your goals</h1>
            <p className="lead">
              Tell us what your organisation is building, who you want to reach and what kind of support you need. We can discuss priorities, agree on a suitable scope and outline the next steps.
            </p>
          </div>
        </AnimatedContent>
        <div className="contact-card">
          <div className="contact-inner">
            <dl>
              <div><dt>Company</dt><dd>CorePrime Marketing Management</dd></div>
              <div><dt>Location</dt><dd>Al Karama, Dubai, United Arab Emirates</dd></div>
              <div>
                <dt>Contact No</dt>
                <dd className="contact-copyable">
                  <span>{PHONE}</span>
                  <button type="button" className="contact-copy-button" aria-label="Copy phone number" onClick={() => copy(PHONE, 'Phone number')}>Copy</button>
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd className="contact-copyable">
                  <a href={'mailto:' + EMAIL}>{EMAIL}</a>
                  <button type="button" className="contact-copy-button" aria-label="Copy email address" onClick={() => copy(EMAIL, 'Email')}>Copy</button>
                </dd>
              </div>
            </dl>
            <span className="copied" role="status">{copied}</span>
          </div>
        </div>
      </div>
      <div className="wrap contact-extra">
        <div className="location-map-block">
          <img className="location-map" src={alKaramaMap} alt="Map of Al Karama and surrounding Bur Dubai area" />
        </div>
        <TextSlot title="Let’s discuss your requirements" sample="Call us to introduce your organisation and tell us what you are looking to achieve. We can discuss your requirements and the most suitable next steps. For written enquiries, please use the contact details above and include your name, organisation and a brief description of your needs." />
      </div>
      <div className="wrap">
        <div className="wordmark" aria-hidden="true">
          <TechText text="CorePrime" fontSize={220} fontWeight={700} color="#f6ecd0" accentColor="#d9b56d" intro="type" reveal="letter" guides={false} specks={10} />
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [page, setPage] = useState(readPage);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onHash = () => {
      setPage(readPage());
      setMenuOpen(false);
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = event => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    const names = { home: 'CorePrime Marketing Management', services: 'Services', about: 'About', approach: 'Our Approach', faqs: 'FAQs', contact: 'Contact' };
    document.title = page === 'home' ? names.home : `${names[page]} · CorePrime`;
  }, [page]);

  const View = { home: Home, services: Services, about: About, approach: Approach, faqs: Faqs, contact: Contact }[page];

  return (
    <>
      <div className="topbar">
        <nav className="site-nav wrap" aria-label="Main navigation">
          <a className="logo" href="#home" onClick={() => setMenuOpen(false)}>Core<b>Prime</b></a>
          <button
            type="button"
            className="site-menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen(open => !open)}
          >
            <span />
            <span />
          </button>
          <div id="site-navigation" className={'site-links' + (menuOpen ? ' is-open' : '')}>
            {[
              ['Home', 'home'],
              ['Services', 'services'],
              ['About', 'about'],
              ['Our approach', 'approach'],
              ['FAQs', 'faqs']
            ].map(([label, target]) => (
              <a
                key={target}
                href={'#' + target}
                aria-current={page === target ? 'page' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
            <a className="site-mobile-contact" href="#contact" onClick={() => setMenuOpen(false)}>Contact us</a>
          </div>
          <a className="site-contact" href="#contact" onClick={() => setMenuOpen(false)}>Contact us</a>
        </nav>
      </div>

      <main key={page} className="page-transition">
        <View />
      </main>

      <footer>
        <div className="wrap">
          <span>© CorePrime Marketing Management · Dubai, United Arab Emirates</span>
          <span>{PHONE}</span>
        </div>
      </footer>
    </>
  );
}
