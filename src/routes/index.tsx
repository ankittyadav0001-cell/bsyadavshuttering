import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: ShutteringStore,
})

const SERVICES = [
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-8 h-8">
        <rect x="4" y="10" width="40" height="28" rx="2"/>
        <line x1="4" y1="24" x2="44" y2="24"/>
        <line x1="16" y1="10" x2="16" y2="38"/>
        <line x1="32" y1="10" x2="32" y2="38"/>
      </svg>
    ),
    name: 'Shuttering Plate',
    desc: 'Heavy-duty steel and plywood formwork panels in multiple sizes for all slab types.',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-8 h-8">
        <line x1="24" y1="4" x2="24" y2="44"/>
        <rect x="18" y="16" width="12" height="16" rx="1"/>
        <line x1="14" y1="4" x2="34" y2="4"/>
        <line x1="14" y1="44" x2="34" y2="44"/>
        <line x1="20" y1="20" x2="28" y2="20"/>
        <line x1="20" y1="28" x2="28" y2="28"/>
      </svg>
    ),
    name: 'Bali — Adjustable Prop',
    desc: 'Telescopic steel props with full height range for reliable vertical support.',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-8 h-8">
        <path d="M14 32 L24 8 L34 32"/>
        <line x1="24" y1="8" x2="24" y2="44"/>
        <line x1="10" y1="32" x2="38" y2="32"/>
      </svg>
    ),
    name: 'U-Head',
    desc: 'Forged U-head jacks that seat directly onto props for secure beam bearing.',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-8 h-8">
        <line x1="24" y1="6" x2="24" y2="42"/>
        <line x1="24" y1="10" x2="10" y2="36"/>
        <line x1="24" y1="10" x2="38" y2="36"/>
        <line x1="24" y1="10" x2="10" y2="20"/>
        <line x1="24" y1="10" x2="38" y2="20"/>
      </svg>
    ),
    name: 'Tripod Stand',
    desc: 'Stable three-leg prop base stands for safe prop positioning on uneven surfaces.',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-8 h-8">
        <rect x="8" y="20" width="32" height="22" rx="2"/>
        <path d="M16 20 V14 C16 10 20 8 24 8 C28 8 32 10 32 14 V20"/>
        <circle cx="24" cy="31" r="3"/>
        <line x1="24" y1="34" x2="24" y2="38"/>
      </svg>
    ),
    name: 'Tool Kit',
    desc: 'Complete set — steel tape, kanti bar, wedges, and clamps delivered with every order.',
  },
]

const REASONS = [
  { num: '01', text: 'Material supplied as per exact site measurement' },
  { num: '02', text: 'Extra buffer stock always kept ready on premises' },
  { num: '03', text: 'Fast same-day delivery within Begowal & surrounding areas' },
  { num: '04', text: 'Unused material taken back — no waste, no loss' },
]

function ShutteringStore() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--paper)' }}>

      {/* ── HEADER ─────────────────────────────────── */}
      <header
        className="noise-bg relative overflow-hidden"
        style={{ background: 'var(--coal)' }}
      >
        {/* diagonal accent stripe */}
        <div
          className="absolute top-0 right-0 w-1/3 h-full opacity-10"
          style={{
            background: 'linear-gradient(135deg, transparent 40%, var(--amber) 100%)',
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div
              className="text-xs font-semibold tracking-[0.25em] uppercase mb-2 anim-fade-in"
              style={{ color: 'var(--amber)', fontFamily: 'Barlow Condensed, sans-serif' }}
            >
              Est. Begowal, Punjab
            </div>
            <h1
              className="anim-slide-up"
              style={{
                fontFamily: 'Barlow Condensed, sans-serif',
                fontWeight: 900,
                fontSize: 'clamp(1.8rem, 5vw, 3rem)',
                lineHeight: 1.05,
                color: 'var(--white)',
                letterSpacing: '-0.01em',
                textTransform: 'uppercase',
              }}
            >
              M/S BS Yadav<br />
              <span style={{ color: 'var(--amber)' }}>&amp; Sons</span>{' '}
              <span style={{ color: 'var(--dust)' }}>Shuttering</span>
            </h1>
          </div>
          <div className="anim-fade-in delay-2 flex flex-col gap-2 text-sm" style={{ color: 'var(--concrete)' }}>
            <a href="tel:6284032348" className="flex items-center gap-2 hover:text-amber-400 transition-colors">
              <PhoneIcon />
              <span>6284032348</span>
            </a>
            <a href="tel:+919872711262" className="flex items-center gap-2 hover:text-amber-400 transition-colors">
              <PhoneIcon />
              <span>+91 98727 11262</span>
            </a>
            <div className="flex items-center gap-2">
              <PinIcon />
              <span>Begowal, Punjab</span>
            </div>
          </div>
        </div>

        {/* border bottom accent */}
        <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, var(--rust) 0%, var(--amber) 50%, transparent 100%)' }} />
      </header>

      {/* ── HERO ────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 hatch-overlay"
          style={{ background: 'var(--steel)' }}
        />
        {/* construction photo */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80"
            alt="Construction slab formwork"
            className="w-full h-full object-cover opacity-20"
            style={{ objectPosition: 'center 60%' }}
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 md:py-32 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p
              className="anim-fade-in text-xs font-semibold tracking-[0.3em] uppercase mb-6"
              style={{ color: 'var(--amber)', fontFamily: 'Barlow Condensed, sans-serif' }}
            >
              Complete Formwork Solutions
            </p>
            <h2
              className="anim-slide-up delay-1"
              style={{
                fontFamily: 'Barlow Condensed, sans-serif',
                fontWeight: 900,
                fontSize: 'clamp(2.5rem, 7vw, 5rem)',
                lineHeight: 0.95,
                color: 'var(--white)',
                textTransform: 'uppercase',
                letterSpacing: '-0.02em',
              }}
            >
              Built for<br />
              <span style={{ color: 'var(--amber)' }}>Slab</span><br />
              Casting
            </h2>
            <p
              className="anim-slide-up delay-2 mt-6 text-base leading-relaxed"
              style={{ color: 'var(--dust)', maxWidth: '38ch' }}
            >
              Trusted shuttering hire service for contractors and builders across Begowal.
              Accurate material sizing, same-day delivery, and full return pickup — so your
              pour goes exactly to plan.
            </p>
            <div className="anim-slide-up delay-3 mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-block px-8 py-3 font-bold text-sm uppercase tracking-widest transition-all hover:scale-105 active:scale-95"
                style={{
                  background: 'var(--amber)',
                  color: 'var(--coal)',
                  fontFamily: 'Barlow Condensed, sans-serif',
                  fontSize: '1rem',
                  letterSpacing: '0.15em',
                  clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))',
                }}
              >
                Get a Quote
              </a>
              <a
                href="#services"
                className="inline-block px-8 py-3 font-bold text-sm uppercase tracking-widest transition-all hover:bg-white/10"
                style={{
                  color: 'var(--white)',
                  fontFamily: 'Barlow Condensed, sans-serif',
                  fontSize: '1rem',
                  letterSpacing: '0.15em',
                  border: '1px solid rgba(255,255,255,0.2)',
                  clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))',
                }}
              >
                Our Stock
              </a>
            </div>
          </div>

          {/* stat cards */}
          <div className="anim-scale-in delay-3 grid grid-cols-2 gap-3">
            {[
              { value: '15+', label: 'Years Serving Builders' },
              { value: '100%', label: 'Measured-to-Spec Supply' },
              { value: '0', label: 'Waste — Return Facility' },
              { value: '1-Day', label: 'Local Delivery' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-5 border relative overflow-hidden"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  borderColor: 'rgba(255,255,255,0.1)',
                }}
              >
                <div
                  className="text-4xl font-black leading-none mb-1"
                  style={{ fontFamily: 'Barlow Condensed, sans-serif', color: 'var(--amber)' }}
                >
                  {stat.value}
                </div>
                <div className="text-xs uppercase tracking-wider" style={{ color: 'var(--concrete)' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ───────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-5 gap-10 items-center">
        <div className="md:col-span-2">
          <div
            className="text-xs font-semibold tracking-[0.25em] uppercase mb-3"
            style={{ color: 'var(--rust)', fontFamily: 'Barlow Condensed, sans-serif' }}
          >
            About the Store
          </div>
          <h3
            style={{
              fontFamily: 'Barlow Condensed, sans-serif',
              fontWeight: 800,
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              lineHeight: 1,
              textTransform: 'uppercase',
              color: 'var(--coal)',
            }}
          >
            Your Local<br />
            <span style={{ color: 'var(--rust)' }}>Formwork</span><br />
            Partner
          </h3>
        </div>
        <div className="md:col-span-3 space-y-4" style={{ color: '#4a4a46' }}>
          <p className="text-base leading-relaxed">
            BS Yadav &amp; Sons has been supplying formwork to construction sites in Begowal and
            surrounding areas for over a decade. We stock every item needed for a complete slab
            casting operation — from shuttering plates and adjustable props to U-heads, tripod
            stands, and on-site tool kits.
          </p>
          <p className="text-base leading-relaxed">
            Every order is prepared to your exact measurements. If your requirements shift on
            site, we keep buffer stock ready so you never face a shortage mid-pour. When the work
            is done, we collect all unused material — so you only pay for what you actually use.
          </p>
        </div>
      </section>

      {/* ── SERVICES ────────────────────────────────── */}
      <section id="services" className="py-20" style={{ background: 'var(--coal)' }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div
                className="text-xs font-semibold tracking-[0.25em] uppercase mb-3"
                style={{ color: 'var(--amber)', fontFamily: 'Barlow Condensed, sans-serif' }}
              >
                What We Supply
              </div>
              <h3
                style={{
                  fontFamily: 'Barlow Condensed, sans-serif',
                  fontWeight: 900,
                  fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                  lineHeight: 1,
                  textTransform: 'uppercase',
                  color: 'var(--white)',
                  letterSpacing: '-0.01em',
                }}
              >
                Our Stock &amp; Services
              </h3>
            </div>
            <p className="text-sm max-w-xs leading-relaxed" style={{ color: 'var(--concrete)' }}>
              All items available for hire on daily/weekly rates. Delivered clean and in working condition.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: 'rgba(255,255,255,0.08)' }}>
            {SERVICES.map((s, i) => (
              <div
                key={s.name}
                className="p-7 group transition-all hover:z-10"
                style={{
                  background: 'var(--coal)',
                  animationDelay: `${i * 0.08}s`,
                }}
              >
                <div
                  className="mb-5 transition-colors"
                  style={{ color: 'var(--amber)' }}
                >
                  {s.icon}
                </div>
                <h4
                  className="mb-2 uppercase"
                  style={{
                    fontFamily: 'Barlow Condensed, sans-serif',
                    fontWeight: 700,
                    fontSize: '1.2rem',
                    color: 'var(--white)',
                    letterSpacing: '0.02em',
                  }}
                >
                  {s.name}
                </h4>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--concrete)' }}>
                  {s.desc}
                </p>
                <div
                  className="mt-5 h-px transition-all duration-300 group-hover:w-full"
                  style={{ background: 'var(--amber)', width: '2rem' }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY US ──────────────────────────────────── */}
      <section className="py-20 relative overflow-hidden">
        {/* large background label */}
        <div
          className="absolute -right-8 top-1/2 -translate-y-1/2 text-[12rem] font-black uppercase select-none pointer-events-none leading-none"
          style={{
            fontFamily: 'Barlow Condensed, sans-serif',
            color: 'rgba(0,0,0,0.04)',
            letterSpacing: '-0.04em',
          }}
        >
          TRUST
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="text-xs font-semibold tracking-[0.25em] uppercase mb-3" style={{ color: 'var(--rust)', fontFamily: 'Barlow Condensed, sans-serif' }}>
            Why Contractors Choose Us
          </div>
          <h3
            className="mb-12"
            style={{
              fontFamily: 'Barlow Condensed, sans-serif',
              fontWeight: 900,
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              lineHeight: 1,
              textTransform: 'uppercase',
              color: 'var(--coal)',
            }}
          >
            Built on<br /><span style={{ color: 'var(--rust)' }}>Reliability</span>
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            {REASONS.map((r) => (
              <div
                key={r.num}
                className="flex gap-6 items-start p-6 border-l-4"
                style={{ borderColor: 'var(--amber)', background: 'white' }}
              >
                <span
                  className="shrink-0 text-3xl font-black opacity-30"
                  style={{ fontFamily: 'Barlow Condensed, sans-serif', color: 'var(--coal)' }}
                >
                  {r.num}
                </span>
                <p className="text-base leading-relaxed font-medium" style={{ color: 'var(--coal)' }}>
                  {r.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ─────────────────────────────────── */}
      <section
        id="contact"
        className="noise-bg relative overflow-hidden"
        style={{ background: 'var(--steel)' }}
      >
        <div
          className="absolute inset-0 hatch-overlay"
          style={{ background: 'var(--iron)' }}
        />
        <div
          className="absolute top-0 left-0 w-96 h-96 opacity-5 rounded-full blur-3xl"
          style={{ background: 'var(--amber)', transform: 'translate(-30%, -30%)' }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div
              className="text-xs font-semibold tracking-[0.25em] uppercase mb-3"
              style={{ color: 'var(--amber)', fontFamily: 'Barlow Condensed, sans-serif' }}
            >
              Get in Touch
            </div>
            <h3
              style={{
                fontFamily: 'Barlow Condensed, sans-serif',
                fontWeight: 900,
                fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
                lineHeight: 1,
                textTransform: 'uppercase',
                color: 'var(--white)',
              }}
            >
              Ready to<br /><span style={{ color: 'var(--amber)' }}>Order?</span>
            </h3>
            <p className="mt-5 text-base leading-relaxed" style={{ color: 'var(--dust)', maxWidth: '36ch' }}>
              Call us with your slab dimensions and we'll calculate the exact quantity needed.
              Delivery available across Begowal and nearby villages.
            </p>
          </div>

          <div className="space-y-5">
            {[
              { label: 'Phone', value: '6284032348', href: 'tel:6284032348' },
              { label: 'Phone', value: '+91 98727 11262', href: 'tel:+919872711262' },
              { label: 'Location', value: 'Begowal, Punjab, India', href: null },
            ].map((item) => (
              <div
                key={item.value}
                className="flex items-start gap-4 p-5"
                style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.04)' }}
              >
                <span
                  className="text-xs uppercase tracking-widest font-semibold pt-0.5 opacity-60 min-w-[5rem]"
                  style={{ color: 'var(--amber)', fontFamily: 'Barlow Condensed, sans-serif' }}
                >
                  {item.label}
                </span>
                {item.href ? (
                  <a
                    href={item.href}
                    className="text-lg font-semibold hover:text-amber-400 transition-colors"
                    style={{ color: 'var(--white)', fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '0.03em' }}
                  >
                    {item.value}
                  </a>
                ) : (
                  <span
                    className="text-lg font-semibold"
                    style={{ color: 'var(--white)', fontFamily: 'Barlow Condensed, sans-serif', letterSpacing: '0.03em' }}
                  >
                    {item.value}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────── */}
      <footer
        className="text-center py-8 text-sm"
        style={{ background: 'var(--coal)', color: 'var(--concrete)', borderTop: '1px solid rgba(255,255,255,0.06)' }}
      >
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <span style={{ fontFamily: 'Barlow Condensed, sans-serif', fontSize: '1rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--dust)' }}>
            BS Yadav &amp; Sons Shuttering Store
          </span>
          <span>© 2026 — Begowal, Punjab. All rights reserved.</span>
        </div>
      </footer>

    </div>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 shrink-0">
      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
    </svg>
  )
}

function PinIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 shrink-0">
      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
    </svg>
  )
}
