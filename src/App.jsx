import { useEffect, useMemo, useRef, useState } from 'react';
import AnimatedContent from './components/AnimatedContent';
import BorderGlow from './components/BorderGlow';
import CircularCarousel from './components/CircularCarousel';
import GradientText from './components/GradientText';
import SpecularButton from './components/SpecularButton';
import axiosLogo from '../images/axios-ads-hub-logo.png';
import coreprimeLogo from '../images/coreprime-logo.png';
import heroImage from '../images/mainhero.jpg';
import alKaramaMap from '../images/al-karama-map.png';

const GOLD = ['#f6ecd0', '#d9b56d', '#b8913f', '#f6ecd0'];
const PHONE = '+971 54 285 2000';
const EMAIL = 'marketing@coreprimeuae.com';

const SERVICES = [
  {
    tag: 'Lead service',
    title: 'Marketing management',
    summary: 'Turn your priorities into an agreed marketing plan, calendar and coordinated activity.',
    text: 'We help businesses and education institutions set priorities, plan campaigns and coordinate approved activity within an agreed scope.',
    list: ['Positioning, audiences and messages', 'Channel and content planning', 'Campaign calendar and review points']
  },
  {
    tag: 'Campaign support',
    title: 'Digital marketing',
    summary: 'Coordinate approved online campaigns for selected audiences, markets and goals.',
    text: 'We prepare and coordinate campaigns using your approved brand, programme or service information, audience settings and media budget.',
    list: ['Approved campaign content', 'Audience and location planning', 'Enquiry routes and delivery review']
  },
  {
    tag: 'Education support',
    title: 'Student referrals by course',
    summary: 'Connect relevant student interest with your admissions team, with the student’s consent.',
    text: 'Share current course details with us. When a prospective student expresses relevant interest, we can recommend the programme and refer the enquiry to admissions with permission.',
    list: ['Course-specific information', 'Enquiry matching', 'Consented referral to admissions'],
    note: 'Your institution verifies eligibility and makes all admissions decisions. Referrals and enrolments are not guaranteed.'
  },
  {
    tag: 'Content and copy',
    title: 'Content and copy',
    summary: 'Develop clear, audience-focused copy and content calendars for agreed channels.',
    text: 'We prepare post concepts, captions and calendars that follow your approved brand voice and explain one clear point about your institution, service or programme.',
    list: ['Social post concepts and captions', 'Content calendars for selected platforms', 'Copy based on approved facts']
  },
  {
    tag: 'Design and video',
    title: 'Design and video',
    summary: 'Create campaign visuals and short-form video using approved brand assets and source material.',
    text: 'We design campaign graphics, posters and announcements, and edit supplied or approved footage and scripts into concise formats for selected social platforms.',
    list: ['Course, intake and event graphics', 'Campaign posters and announcements', 'Short-form social video']
  },
  {
    tag: 'Public relations',
    title: 'Public relations and corporate communications',
    summary: 'Prepare clear, consistent communications using information your team has approved.',
    text: 'We help prepare public relations and corporate communication materials that present your organisation, services and programmes accurately across agreed channels.',
    list: ['Corporate communication copy', 'Public relations materials', 'Consistent approved messaging'],
    note: 'Drafts are reviewed with your team for accuracy, clarity and brand consistency before publication.'
  }
];

const MARKETS = [
  ['India', 'Selected campaign market'],
  ['United Arab Emirates', 'Selected Gulf market'],
  ['Saudi Arabia', 'Selected Gulf market'],
  ['Bahrain', 'Selected Gulf market'],
  ['Kuwait', 'Selected Gulf market'],
  ['Oman', 'Selected Gulf market'],
  ['Qatar', 'Selected Gulf market']
];

const FAQS = [
  ['Who do you work with?', 'We support businesses and education institutions with marketing management, public relations, digital marketing and design. The plan and services are shaped around your goals and agreed scope.'],
  ['Can we use one service on its own?', 'Yes. Marketing management can stand alone or be combined with digital marketing, creative work or course-specific student referrals. Responsibilities and approvals are agreed before work begins.'],
  ['How do student referrals work?', 'Your team shares current course details. When a prospective student expresses relevant interest, we can recommend a suitable programme and refer the enquiry to admissions with the student’s consent.'],
  ['Who makes admissions decisions?', 'Your institution provides official guidance, checks eligibility and makes every admission decision directly with the student. Students pay fees directly to the institution. Referral volume, applications, admissions and enrolments are not guaranteed.'],
  ['Which markets can campaigns cover?', 'Campaign markets can include India and selected Gulf countries: the United Arab Emirates, Saudi Arabia, Bahrain, Kuwait, Oman and Qatar. We agree the locations and intended audience with your team for each campaign.'],
  ['What does campaign reporting include?', 'Where platform information is available, reports can cover reach, impressions, engagement, clicks, enquiry activity and spend against the approved budget. Results help guide the next campaign cycle; they do not guarantee applications or admissions.'],
  ['Who approves content and campaign budgets?', 'Your team approves programme and business information, brand materials, audience settings, media budgets and launch details. We agree roles, enquiry routes and reporting before activity begins.']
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
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9A1B1E"/><stop offset="0.42" stop-color="#1d2c52"/><stop offset="1" stop-color="#0b1530"/></linearGradient></defs>${shapes}<text x="28" y="364" font-family="Plus Jakarta Sans, Arial, sans-serif" font-weight="800" font-size="30" fill="#f6ecd0">${label}</text></svg>`;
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
      <BorderGlow backgroundColor="#101b38" glowColor="40 62 70" colors={['#f6ecd0', '#d9b56d', '#9A1B1E']} borderRadius={22} glowRadius={36}>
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
            <span className="label">Start a conversation</span>
            <h2 className="section-title">Let’s discuss your campaign goals</h2>
            <p className="lead">Tell us what your business or institution wants to communicate, which audiences you want to reach and what support would be useful.</p>
          </div>
          <a className="ghost" href="#contact">Discuss your priorities</a>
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
              Marketing for businesses and education institutions
            </GradientText>
          </h1>
          <p className="lead">
            Established in Dubai in 2020, CorePrime is a marketing and communications partner for businesses and education institutions. We help you explain services and programmes clearly, reach relevant audiences and coordinate approved campaigns within an agreed scope.
          </p>
          <div className="hero-media">
            <div className="hero-actions">
              <SpecularButton size="lg" radius={999} lineColor="#f6ecd0" baseColor="#d9b56d" tint="#d9b56d" tintOpacity={0.1} textColor="#f6ecd0" autoAnimate onClick={() => go('contact')}>
                Discuss your priorities
              </SpecularButton>
              <button type="button" className="ghost" onClick={() => go('services')}>Explore our services</button>
            </div>
            <Slot src={heroImage} alt="Dubai skyline at dusk" ratio="21 / 9" label="Hero photo" tip="a real photo of the CorePrime team at work, or a well-lit Dubai skyline shot. Wide, 2400 px or more across, with the subject toward the centre." className="hero-slot" />
          </div>
          <div className="hero-context">
            <div className="hero-context-origin">
              <span className="label">Established</span>
              <strong>2020</strong>
              <span>Dubai, UAE</span>
            </div>
            <div className="hero-context-division">
              <span className="label">Core capabilities</span>
              <h2>Marketing, PR, digital and design</h2>
              <p>Planning and approved campaign support, shaped around your priorities.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap about-grid">
          <AnimatedContent distance={40} duration={0.7} trigger="mount">
            <div className="about-copy">
              <span className="label">Who we are</span>
              <h2 className="section-title">A Dubai-based marketing partner for businesses and education institutions</h2>
              <p className="lead">
                We combine marketing planning with public relations, creative work and digital campaign support. Together, we agree the message, audience, responsibilities and next steps.
              </p>
              <div><a className="ghost" href="#about">Meet CorePrime</a></div>
            </div>
          </AnimatedContent>
          <div className="glass-wrap">
            <div className="quote">
              <span className="label">Our focus</span>
              <p>Clear communication. Careful planning. Campaigns your team has approved.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="section-head">
            <span className="label">Services</span>
            <h2 className="section-title">A focused set of services, built around your plan</h2>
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
            <span className="label">A clear start</span>
            <h2 className="section-title">Agree the brief before activity begins</h2>
            <p className="lead">We align your goals, services, responsibilities, approvals and budget before coordinating the agreed work.</p>
          </div>
          <div className="gallery">
            {[
              ['Set priorities', 'Choose the business goals, programmes, audiences and markets that matter.'],
              ['Agree the plan', 'Confirm the services, content, channels, timing, budget and team roles.'],
              ['Approve and begin', 'Your team approves the information and campaign details before launch.']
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
            <span className="label">Professional delivery</span>
            <h2 className="section-title">Clear roles at every stage</h2>
          </div>
          <div className="preview">
            {[
              ['Client-approved information', 'Your team confirms facts, brand materials, audiences and budgets before launch.'],
              ['Organised delivery', 'We coordinate the approved creative, publishing and advertising within the agreed scope.'],
              ['Useful review', 'We share available results and feedback to help plan the next campaign cycle.']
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
          <TextSlot title="A consistent quality standard" sample="We use current, client-approved information and brand guidelines. Before publication, we check messages and designs for factual accuracy, clarity and consistency." />
        </div>
      </section>
      <Cta />
    </>
  );
}

function Services() {
  const marketItems = useMemo(
    () => MARKETS.map(([title, subtitle], i) => ({ src: art(i, title), alt: title, title, subtitle })),
    []
  );
  return (
    <>
      <section className="band page-top">
        <div className="wrap">
          <div className="section-head">
            <span className="label">Partnership options</span>
            <h1 className="section-title big">Start with marketing management</h1>
            <p className="lead">Marketing management sets the direction. Digital marketing, student referrals and creative communications can support the plan or be arranged separately within an agreed scope.</p>
          </div>
          <AnimatedContent distance={50} duration={0.7} stagger={0.08} trigger="mount">
            <div className="grid">{SERVICES.map(s => <ServiceCard key={s.title} s={s} />)}</div>
          </AnimatedContent>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="section-head">
            <span className="label">Market and audience planning</span>
            <h2 className="section-title">Choose the markets that fit your plan</h2>
            <p className="lead">
              Campaigns can cover India and the Gulf markets your team selects: the United Arab Emirates, Saudi Arabia, Bahrain, Kuwait, Oman and Qatar. We agree each audience, location, message and campaign timing with you.
            </p>
          </div>
          <div className="carousel-stage">
            <span className="blob b1" aria-hidden="true" />
            <span className="blob b2" aria-hidden="true" />
            <div className="carousel">
            <CircularCarousel items={marketItems} preset="cylinder" intro="rise" cardWidth={280} gap={110} aspectRatio={1} speed={8} captions innerShade={0.15} fadeColor="#16244a" cornerRadius={18} />
            </div>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="section-head">
            <span className="label">Creative services</span>
            <h2 className="section-title">Clear content, consistent design</h2>
            <p className="lead">We develop material from information and assets you provide or approve, then share drafts for review before scheduling or publication.</p>
          </div>
          <div className="gallery four">
            {['Social posts and content calendars', 'Course and intake graphics', 'Short-form social video', 'PR and corporate copy'].map(t => (
              <Slot key={t} ratio="1 / 1" label={t} tip="a clean mock-up or a real example, shown at full size and in the client’s own colours." />
            ))}
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap duo">
          <TextSlot
            title="Clear responsibilities and approvals"
            sample="Before work begins, we agree who approves content, audience settings, media budgets and launch details. Your team verifies institutional information and handles official student guidance and admissions decisions."
          />
          <TextSlot
            title="Reporting with realistic expectations"
            sample="Where platform data is available, we review reach, impressions, engagement, clicks, enquiry activity and spend against budget. Applications, admissions, enrolments and referral volumes are not guaranteed."
          />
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
            <span className="label">Who we are</span>
            <h1 className="section-title big">A Dubai-based marketing and communications company</h1>
            <p className="lead">Established in 2020, CorePrime supports businesses and education institutions through marketing management, public relations, digital marketing and design. We help clients explain their services and programmes clearly, reach relevant audiences and coordinate approved campaigns within an agreed scope.</p>
          </div>
          <div className="about-purpose">
            <span className="label">At a glance</span>
            <h2 className="section-title">Established 2020<br />Dubai, UAE</h2>
            <p className="lead">Core capabilities: marketing management, public relations, digital marketing and design.</p>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap duo">
          <TextSlot
            title="Our mission"
            sample="We help clients communicate services and programmes clearly through marketing, public relations, digital campaigns and creative work, guided by client priorities."
          />
          <TextSlot
            title="Our vision"
            sample="To be a trusted partner for businesses and education institutions, known for clear communication, careful planning and professional work."
          />
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <TextSlot
            title="Quality and information handling"
            sample="We use current client-approved facts and brand guidelines, then check messages and designs for accuracy, clarity and consistency. Before work begins, we agree how business and enquiry information is used, limit access to authorised people and identify who receives reports. We collect only the contact details needed for the stated purpose and share relevant student enquiries with admissions only with permission."
          />
        </div>
      </section>
      <Cta />
    </>
  );
}

function Approach() {
  const steps = [
    ['Discover', 'Understand your organisation, services or courses, current activity, audiences, markets and goals through a focused briefing.'],
    ['Plan', 'Set the scope, message, channels, creative needs, schedule, budget, team roles and reporting approach for review.'],
    ['Approve', 'Your team confirms facts, brand materials, audience settings, campaign budget and launch details.'],
    ['Deliver', 'We coordinate the approved creative, publishing and advertising, monitor delivery and share progress.'],
    ['Review', 'We present available results, listen to feedback and agree changes or next steps for the next campaign cycle.']
  ];
  return (
    <>
      <section className="band page-top">
        <div className="wrap approach">
          <AnimatedContent distance={40} duration={0.7} trigger="mount">
            <div className="about-copy">
              <span className="label">Professional delivery</span>
              <h1 className="section-title big">A team process with clear approvals</h1>
              <p className="lead">
                Each campaign moves through an agreed workflow, with responsibilities set before launch. We work with your team from the initial brief through delivery and review.
              </p>
            </div>
          </AnimatedContent>
          <ol className="approach-steps">
            {steps.map(([title, description], index) => (
              <li key={title}>
                <span className="approach-number">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h2>{title}</h2>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <TextSlot
            title="A professional team, clear responsibilities"
            sample="We agree scope, approvals, budgets, reporting and enquiry handling before activity begins. Your team retains control of official information, final approvals and admissions decisions."
          />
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
            <span className="label">Start a conversation</span>
            <h1 className="section-title big">Let’s discuss your campaign goals</h1>
            <p className="lead">
              Tell us what your business or institution wants to communicate, the programmes or services you want to promote, and which audiences or markets matter. We can discuss priorities, agree responsibilities and approvals, and outline a clear next step.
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
                <dd className="contact-copyable contact-email">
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
        <TextSlot title="Prepare for the first conversation" sample="Share your goals, selected services or courses, intended audience and preferred markets. We can discuss the scope, approvals, responsibilities, budget and reporting approach before agreeing on the work." />
      </div>
      <div className="wrap">
        <div className="contact-brand-lockup" role="group" aria-label="CorePrime and Axios brands">
          <img className="coreprime-logo" src={coreprimeLogo} alt="CorePrime Marketing Management" />
          <img className="axios-logo" src={axiosLogo} alt="Axios Ads.Hub" />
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
    const names = { home: 'CorePrime Marketing Management | Dubai', services: 'Services', about: 'About CorePrime', approach: 'How We Work', faqs: 'FAQs', contact: 'Contact CorePrime' };
    document.title = page === 'home' ? names.home : `${names[page]} · CorePrime`;
  }, [page]);

  const View = { home: Home, services: Services, about: About, approach: Approach, faqs: Faqs, contact: Contact }[page];

  return (
    <>
      <div className="topbar">
        <nav className="site-nav wrap" aria-label="Main navigation">
          <a className="brand-logos" href="#home" onClick={() => setMenuOpen(false)}>
            <img className="coreprime-logo" src={coreprimeLogo} alt="CorePrime Marketing Management" />
            <img className="axios-logo" src={axiosLogo} alt="Axios Ads.Hub" />
          </a>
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
              ['How we work', 'approach'],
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
          <div className="footer-brand-lockup" role="group" aria-label="CorePrime and Axios brands">
            <img className="coreprime-logo" src={coreprimeLogo} alt="CorePrime Marketing Management" />
            <img className="axios-logo" src={axiosLogo} alt="Axios Ads.Hub" />
          </div>
          <span>© CorePrime Marketing Management · Marketing and communications · Dubai, UAE</span>
          <span>{PHONE}</span>
        </div>
      </footer>
    </>
  );
}
