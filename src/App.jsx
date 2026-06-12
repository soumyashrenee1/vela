import { useState, useEffect } from 'react'

/* ─── Brand & product data — the grounding material Launch IQ's Foundry agents
   scrape/consume to build the campaign. Kept detailed on purpose. ─── */

const STATS = [
  { v: '620 km', l: 'WLTP range' },
  { v: '3.4 s', l: '0–100 km/h' },
  { v: '350 kW', l: 'Peak charging' },
  { v: '5★', l: 'Safety target' },
]

const MODELS = [
  { name: 'Vela Aura', tag: 'Electric sedan', img: 'hero.webp', price: 'From $42,900',
    specs: [['Range', '620 km'], ['0–100', '3.4 s'], ['Seats', '5']] },
  { name: 'Vela Strata', tag: 'Electric SUV', img: 'suv.webp', price: 'From $49,900',
    specs: [['Range', '580 km'], ['0–100', '4.1 s'], ['Seats', '7']] },
]

const TRIMS = [
  { name: 'Aura Standard Range', price: '$42,900', range: '480 km', accel: '5.8 s', drive: 'Rear-wheel drive',
    inc: ['84 kWh battery', '19-inch aero wheels', 'Vela Pilot (highway assist)', '11 kW AC charging'] },
  { name: 'Aura Long Range', price: '$49,900', range: '620 km', accel: '4.9 s', drive: 'Rear-wheel drive',
    inc: ['Extended-range pack', '20-inch wheels', 'Premium audio', 'Heated & ventilated seats'], best: true },
  { name: 'Aura Performance', price: '$58,900', range: '580 km', accel: '3.4 s', drive: 'Dual-motor AWD',
    inc: ['Dual-motor AWD', '21-inch wheels', 'Adaptive suspension', 'Vela Pilot Plus'] },
]

const SPECS = [
  ['Usable battery', '84 kWh (NMC, cobalt-reduced)'],
  ['Range (WLTP)', 'Up to 620 km'],
  ['Energy consumption', '15.2 kWh / 100 km'],
  ['Drivetrain', 'RWD or dual-motor AWD'],
  ['Peak power', 'Up to 420 kW (563 hp)'],
  ['Torque', '660 Nm'],
  ['0–100 km/h', '3.4 s (Performance)'],
  ['Top speed', '210 km/h'],
  ['DC fast charging', '350 kW · 10–80% in 18 min'],
  ['AC charging', '11 kW onboard'],
  ['Dimensions (L×W×H)', '4,930 × 1,950 × 1,445 mm'],
  ['Wheelbase', '2,970 mm'],
  ['Kerb weight', '2,010 kg'],
  ['Cargo', '480 L boot + 70 L frunk'],
  ['Drag coefficient', '0.21 Cd'],
  ['Wheels', '19" – 21"'],
]

const PILOT = [
  { t: 'Adaptive highway assist', d: 'Lane-centred adaptive cruise that holds speed, gap and lane with confidence on the motorway.' },
  { t: 'Automated lane changes', d: 'Signal and Vela Pilot finds the gap and moves over; on-route navigation handles ramps.' },
  { t: 'Auto park & summon', d: 'Parallel and perpendicular self-parking, plus low-speed summon in tight car parks.' },
  { t: 'Vision + radar suite', d: '8 cameras, front radar and 12 ultrasonic sensors with 360° surround view.' },
  { t: 'Driver-attention safety', d: 'Cabin monitoring ensures the driver stays engaged, with clear hand-off prompts.' },
  { t: 'Better over the air', d: 'Vela Pilot improves with every OTA update — capabilities expand after you buy.' },
]

const CHARGING = [
  ['10–80% in 18 minutes', 'On a 350 kW DC fast charger — roughly 300 km of range in 12 minutes.'],
  ['Charge at home overnight', '11 kW AC adds a full charge by morning from a home wallbox.'],
  ['Vela Charge network', '8,000+ plug-and-charge stalls — pull in, plug in, billing is automatic.'],
  ['Smart route planner', 'Navigation pre-conditions the battery and books charging stops on long trips.'],
]

const SAFETY = [
  'Designed to a 5-star Euro NCAP target with a rigid battery-integrated body structure.',
  'Automatic emergency braking, blind-spot monitoring and rear cross-traffic alert as standard.',
  '9 airbags and a reinforced occupant cell with energy-absorbing crumple zones.',
  'Continuous safety improvements delivered over the air for the life of the car.',
]

const SUSTAIN = [
  ['Carbon-neutral assembly', 'Final assembly runs on 100% renewable electricity, with offset logistics.'],
  ['Responsible materials', 'Over 60% of interior surfaces use recycled or renewable materials.'],
  ['Battery take-back', 'End-of-life packs are recovered and recycled through our closed-loop programme.'],
  ['Cobalt-reduced chemistry', 'Higher-nickel cells cut cobalt while lifting energy density and range.'],
]

const OWNERSHIP = [
  ['Vehicle warranty', '4 years / 80,000 km'],
  ['Battery & drive', '8 years / 192,000 km, ≥70% capacity'],
  ['Roadside assistance', '24/7 for 4 years'],
  ['Mobile service', 'We come to you for most service jobs'],
  ['Software', 'Free over-the-air updates for life'],
  ['Returns', '7-day / 1,000 km happiness guarantee'],
]

const AUDIENCE = [
  { t: 'The upgrader', d: 'Coming from a premium petrol saloon and ready to go electric without losing refinement.' },
  { t: 'The first premium EV buyer', d: 'Wants standout design and long range, but balks at flagship-EV pricing.' },
  { t: 'The design-led professional', d: 'Values minimal, considered design and software that just works.' },
  { t: 'The growing family', d: 'Eyeing the seven-seat Strata for space, safety and low running costs.' },
]

const OFFER = [
  ['$250 to reserve', 'Fully refundable, no commitment — secures your place in the delivery queue.'],
  ['Founders’ benefit', 'The first 1,000 reservations receive complimentary lifetime fast-charging on the Vela Charge network.'],
  ['Premium upgrade', 'Founders also get a complimentary premium interior upgrade at no cost.'],
  ['Delivery timeline', 'Production begins late 2026; first customer deliveries in Q1 2027.'],
]

const AWARDS = [
  ['“Design of the Year”', 'EV Review, 2026'],
  ['“Best value premium EV”', 'AutoFuture Awards'],
  ['“One to watch”', 'Future Mobility Index'],
]

const PRESS = [
  { q: 'Vela has done the hard thing — a genuinely premium electric car that normal people can actually afford.', a: 'EV Review' },
  { q: 'The Aura’s cabin is the calmest, most considered interior in its class.', a: 'AutoFuture' },
  { q: 'Vela Pilot is confident and, crucially, honest about what it can and can’t do.', a: 'Drive Weekly' },
]

const TESTIMONIALS = [
  { q: 'I reserved the day it opened. The design sold me; the price made it a no-brainer.', a: 'Priya · Long Range reservation' },
  { q: 'Finally a premium EV that doesn’t feel like it’s showing off. It just feels right.', a: 'Marcus · Performance reservation' },
  { q: 'We went for the Strata for the family. Seven seats, that range, and it looks superb.', a: 'The Alvarez family · Strata reservation' },
]

const FAQ = [
  ['What range will I really get day to day?', 'WLTP range is up to 620 km on the Long Range. Real-world highway driving typically returns 460–540 km depending on speed, climate and load.'],
  ['Can I charge at home?', 'Yes. An 11 kW home wallbox adds a full charge overnight. A standard outlet works too, just more slowly. You can also schedule charging for off-peak rates.'],
  ['Is Vela Pilot self-driving?', 'Vela Pilot is an advanced driver-assistance system. It keeps you in lane, manages speed and changes lanes, but you remain responsible and must stay attentive at all times.'],
  ['How long is the battery warranty?', 'Eight years or 192,000 km, guaranteeing at least 70% of original capacity.'],
  ['Is the $250 reservation refundable?', 'Completely. It holds your place in the queue and can be refunded any time before you confirm your order.'],
  ['When will I get my car?', 'Production starts in late 2026 with first deliveries in Q1 2027. Reservation order influences delivery priority.'],
  ['How does servicing work?', 'Most service is handled by mobile technicians who come to you, plus a growing network of Vela service centres. Software is updated over the air.'],
  ['Do you take trade-ins?', 'Yes — you can add a trade-in valuation when you confirm your order, applied directly against your balance.'],
]

const SOCIAL = ['Instagram @velamotors', 'LinkedIn /vela-motors', 'YouTube /velamotors', 'X @vela']

/* ─── reveal-on-scroll ─── */
function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: 0.1 })
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function Reserve() {
  const [f, setF] = useState({ name: '', email: '', model: 'Vela Aura', variant: 'Long Range', city: '' })
  const [done, setDone] = useState(false)
  const [err, setErr] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  function submit(e) {
    e.preventDefault()
    if (!f.name.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)) { setErr('Please enter your name and a valid email.'); return }
    setErr(''); setDone(true)
  }
  if (done) return (
    <div className="reserve reveal">
      <div className="check">✓</div>
      <h2>Reservation received.</h2>
      <p className="lede center">Thanks, {f.name.split(' ')[0]} — your {f.model} ({f.variant}) reservation is in. We’ve sent a confirmation to {f.email}. You’re in line for complimentary lifetime fast-charging.</p>
      <button className="btn lg" onClick={() => { setDone(false); setF({ ...f, name: '', email: '', city: '' }) }}>Reserve another</button>
    </div>
  )
  return (
    <div className="reserve reveal">
      <p className="eyebrow">Reservations are open</p>
      <h2>Be among the first to drive.</h2>
      <p className="lede center">Reserve for a fully refundable $250. The first 1,000 reservations receive complimentary lifetime fast-charging and a premium interior upgrade.</p>
      <form className="form" onSubmit={submit}>
        <div className="form-row">
          <input className="fld" placeholder="Full name" value={f.name} onChange={set('name')} />
          <input className="fld" placeholder="Email address" type="email" value={f.email} onChange={set('email')} />
        </div>
        <div className="form-row">
          <select className="fld" value={f.model} onChange={set('model')}><option>Vela Aura</option><option>Vela Strata</option></select>
          <select className="fld" value={f.variant} onChange={set('variant')}><option>Standard Range</option><option>Long Range</option><option>Performance</option></select>
          <input className="fld" placeholder="City" value={f.city} onChange={set('city')} />
        </div>
        {err && <p className="err">{err}</p>}
        <button className="btn lg" type="submit">Reserve for $250 — refundable</button>
        <p className="fine">No payment taken in this demo. A fictional brand for demonstration.</p>
      </form>
    </div>
  )
}

function Section({ id, kicker, title, lede, children, className = '' }) {
  return (
    <section className={`sec ${className}`} id={id}>
      <div className="wrap">
        {kicker && <p className="eyebrow reveal">{kicker}</p>}
        {title && <h2 className="reveal">{title}</h2>}
        {lede && <p className="lede reveal">{lede}</p>}
        {children}
      </div>
    </section>
  )
}

export default function App() {
  useReveal()
  return (
    <div className="page">
      <nav className="nav">
        <a className="brand" href="#top"><img src="vela-logo.svg" alt="Vela" height="26" /></a>
        <div className="nav-links">
          <a href="#models">Models</a>
          <a href="#specs">Specs</a>
          <a href="#pilot">Vela Pilot</a>
          <a href="#charging">Charging</a>
          <a href="#company">Company</a>
          <a href="#faq">FAQ</a>
          <a className="btn" href="#reserve">Reserve</a>
        </div>
      </nav>

      {/* hero */}
      <header className="hero" id="top">
        <div className="wrap hero-inner">
          <p className="eyebrow">Introducing the Vela Aura</p>
          <h1>Premium electric,<br /><span className="grad">within reach.</span></h1>
          <p className="sub">A design-first electric sedan with up to 620 km of range, sub-3.5s acceleration and Vela&nbsp;Pilot driver assistance — the premium EV experience, without the premium price.</p>
          <div className="hero-cta">
            <a className="btn lg" href="#reserve">Reserve the Aura</a>
            <a className="btn lg ghost" href="#pilot">Explore the tech</a>
          </div>
          <p className="price">From $42,900 · Deliveries begin Q1 2027</p>
        </div>
        <div className="wrap"><figure className="hero-shot reveal"><img src="hero.webp" alt="The Vela Aura electric sedan" /></figure></div>
      </header>

      <section className="wrap"><div className="stats reveal">{STATS.map((s) => (
        <div className="stat" key={s.l}><div className="stat-v">{s.v}</div><div className="stat-l">{s.l}</div></div>
      ))}</div></section>

      {/* design */}
      <section className="split" id="design"><div className="wrap split-inner reveal">
        <div className="split-copy">
          <h2>Design that earns a second look</h2>
          <p>Sculpted aluminium, a frameless glass roof and a calm, screen-light cabin. The Aura is luxury that feels effortless — engineered not to win a spec sheet, but to feel right every time you drive.</p>
          <ul className="ticks">
            <li>A 15-inch central display with ambient, distraction-free design.</li>
            <li>Sustainable materials throughout the cabin.</li>
            <li>A 0.21 drag coefficient — quieter, smoother, more range.</li>
          </ul>
        </div>
        <figure className="split-img"><img src="interior.webp" alt="Vela Aura interior" /></figure>
      </div></section>

      {/* models */}
      <Section id="models" title="The lineup" lede="Two ways to go electric — the same design, range and software, built for how you drive.">
        <div className="model-grid">{MODELS.map((m) => (
          <article className="model reveal" key={m.name}>
            <figure className="model-img"><img src={m.img} alt={m.name} /></figure>
            <div className="model-body">
              <div className="model-head"><div><h3>{m.name}</h3><span className="model-tag">{m.tag}</span></div><span className="model-price">{m.price}</span></div>
              <div className="model-specs">{m.specs.map(([k, v]) => <div key={k}><b>{v}</b><span>{k}</span></div>)}</div>
              <a className="btn" href="#reserve">Reserve the {m.name.split(' ')[1]}</a>
            </div>
          </article>
        ))}</div>
      </Section>

      {/* trims & pricing */}
      <Section id="pricing" kicker="Aura trims & pricing" title="Choose your Aura" lede="Transparent pricing. No surprise add-ons, no trims-maze — pick the range and performance you want.">
        <div className="trims">{TRIMS.map((t) => (
          <div className={`trim reveal ${t.best ? 'best' : ''}`} key={t.name}>
            {t.best && <span className="trim-flag">Most popular</span>}
            <h3>{t.name}</h3>
            <div className="trim-price">{t.price}</div>
            <div className="trim-key"><span>{t.range} range</span><span>{t.accel} 0–100</span><span>{t.drive}</span></div>
            <ul className="ticks">{t.inc.map((i) => <li key={i}>{i}</li>)}</ul>
            <a className="btn ghost" href="#reserve">Reserve</a>
          </div>
        ))}</div>
      </Section>

      {/* full specifications */}
      <Section id="specs" kicker="Full specifications" title="Engineered to the detail" lede="Vela Aura Long Range / Performance. Figures are WLTP and subject to final homologation.">
        <div className="spec-table reveal">{SPECS.map(([k, v]) => (
          <div className="spec-row" key={k}><span className="spec-k">{k}</span><span className="spec-v">{v}</span></div>
        ))}</div>
      </Section>

      {/* Vela Pilot / software */}
      <Section id="pilot" kicker="Vela Pilot & software" title="Intelligence, built in" lede="Confident assisted driving and a car that improves over the air. Vela Pilot keeps you safer; updates keep you current.">
        <figure className="band-img reveal"><img src="charging.webp" alt="Vela Aura" /></figure>
        <div className="grid">{PILOT.map((x) => (<div className="card reveal" key={x.t}><h3>{x.t}</h3><p>{x.d}</p></div>))}</div>
      </Section>

      {/* charging */}
      <Section id="charging" kicker="Range & charging" title="Charge less, drive more">
        <div className="grid two">{CHARGING.map(([t, d]) => (<div className="card reveal" key={t}><h3>{t}</h3><p>{d}</p></div>))}</div>
      </Section>

      {/* gallery */}
      <Section className="gallery-sec" title="Designed to be driven">
        <div className="gallery">
          <figure className="gal wide reveal"><img src="road.webp" alt="Vela Aura on the open road" /></figure>
          <figure className="gal reveal"><img src="rear.webp" alt="Vela Aura rear" /></figure>
          <figure className="gal reveal"><img src="blue.webp" alt="Vela Aura in Abyss Blue" /></figure>
          <figure className="gal reveal"><img src="interior.webp" alt="Vela Aura interior" /></figure>
        </div>
      </Section>

      {/* safety + sustainability */}
      <Section id="safety" kicker="Safety" title="Built to protect">
        <div className="duo">
          <ul className="ticks big reveal">{SAFETY.map((s) => <li key={s}>{s}</li>)}</ul>
          <div className="reveal">
            <h3 className="sub-h">Sustainability</h3>
            <div className="mini-grid">{SUSTAIN.map(([t, d]) => (<div className="mini" key={t}><b>{t}</b><p>{d}</p></div>))}</div>
          </div>
        </div>
      </Section>

      {/* warranty / ownership */}
      <Section id="ownership" kicker="Ownership" title="Easy to live with" lede="Premium ownership without the premium hassle.">
        <div className="own-grid">{OWNERSHIP.map(([k, v]) => (<div className="own reveal" key={k}><b>{v}</b><span>{k}</span></div>))}</div>
      </Section>

      {/* why vela */}
      <section className="split alt" id="why"><div className="wrap split-inner reveal">
        <figure className="split-img"><img src="profile.webp" alt="Vela Aura profile" /></figure>
        <div className="split-copy">
          <h2>Why drivers choose Vela</h2>
          <p>The established premium EV brands gave us great cars at a steep price; legacy luxury makers bolted batteries onto old platforms. Vela was built electric from the ground up — for people who want design, range and software without overpaying.</p>
          <ul className="ticks">
            <li>Premium range and performance at a mid-market price.</li>
            <li>Software-defined and continuously improving — never out of date.</li>
            <li>Transparent pricing. No trims-maze, no surprise add-ons.</li>
            <li>Designed for daily life, not just the launch video.</li>
          </ul>
        </div>
      </div></section>

      {/* company */}
      <Section id="company" kicker="Our company" title="Built electric, from the ground up" lede="Vela Motors was founded in 2021 with one goal: make a genuinely premium electric car attainable. We design our own platform, software and battery systems in-house — so nothing is a compromise inherited from a petrol past.">
        <div className="grid">
          <div className="card reveal"><h3>Our mission</h3><p>Premium electric mobility, within reach — beautiful design, real range and honest pricing for the many, not the few.</p></div>
          <div className="card reveal"><h3>Design-first</h3><p>Every decision starts with how it looks, feels and works for a real person on a real day — not a spec sheet.</p></div>
          <div className="card reveal"><h3>Software at the core</h3><p>Our vehicles are defined by software and improve continuously over the air, long after you take delivery.</p></div>
          <div className="card reveal"><h3>Honest by default</h3><p>Transparent pricing, no hidden add-ons, and a happiness guarantee. We earn trust the slow way.</p></div>
        </div>
      </Section>

      {/* who it's for */}
      <Section id="audience" kicker="Who it’s for" title="Made for the way you actually drive">
        <div className="grid">{AUDIENCE.map((a) => (<div className="card reveal" key={a.t}><h3>{a.t}</h3><p>{a.d}</p></div>))}</div>
      </Section>

      {/* launch offer / campaign */}
      <Section id="offer" kicker="The launch" title="Founders’ Edition offer" lede="A limited launch programme for the first wave of Vela drivers.">
        <div className="grid two">{OFFER.map(([t, d]) => (<div className="card accent reveal" key={t}><h3>{t}</h3><p>{d}</p></div>))}</div>
      </Section>

      {/* recognition */}
      <Section id="press" kicker="Recognition" title="Early acclaim">
        <div className="awards reveal">{AWARDS.map(([a, b]) => (<div className="award" key={a}><b>{a}</b><span>{b}</span></div>))}</div>
        <div className="quotes">{PRESS.map((p) => (<blockquote className="quote reveal" key={p.a}>“{p.q.replace(/^“|”$/g, '')}”<cite>— {p.a}</cite></blockquote>))}</div>
      </Section>

      {/* testimonials */}
      <Section id="testimonials" kicker="From our reservation holders" title="People are already in">
        <div className="grid">{TESTIMONIALS.map((t) => (<div className="card reveal" key={t.a}><p className="t-quote">“{t.q}”</p><span className="t-author">{t.a}</span></div>))}</div>
      </Section>

      {/* faq */}
      <Section id="faq" kicker="Questions" title="Frequently asked">
        <div className="faq reveal">{FAQ.map(([q, a]) => (
          <details className="faq-item" key={q}><summary>{q}</summary><p>{a}</p></details>
        ))}</div>
      </Section>

      {/* reserve */}
      <section className="wrap" id="reserve"><Reserve /></section>

      {/* contact */}
      <Section id="contact" kicker="Stay in the loop" title="Follow Vela">
        <p className="lede reveal">Press enquiries: press@vela.example · Reservations: hello@vela.example</p>
        <div className="social reveal">{SOCIAL.map((s) => <span className="chip" key={s}>{s}</span>)}</div>
      </Section>

      <footer className="footer">
        <img src="vela-logo.svg" alt="Vela" height="22" />
        <p>Vela Motors · The Vela Aura &amp; Strata · Premium electric, within reach.</p>
        <p className="fine">A fictional brand created for a product demonstration. Specifications are illustrative.</p>
      </footer>
    </div>
  )
}
