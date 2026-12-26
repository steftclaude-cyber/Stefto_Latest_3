import { ContactForm } from "@/components/ContactForm";
import { Header } from "@/components/Header";
import { ServicesTabs } from "@/components/ServicesTabs";
import { UkClock } from "@/components/UkClock";
import { EMAIL, FAQS, PROMISES, STEPS, TEAM } from "@/lib/content";

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        {/* 1. Opening */}
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="dot" /> Accounting for UK businesses
            </p>
            <h1>
              Your UK books, <i>done properly</i> and checked twice.
            </h1>
            <p className="hero-sub">
              Bookkeeping, VAT, month-end and year-end accounts, prepared by our team, reviewed by a second person and delivered in
              your working day.
            </p>
            <div className="hero-actions">
              <a href="#contact" className="btn btn-accent">
                Start with a trial month
              </a>
              <a href="#services" className="btn btn-line">
                See the five services
              </a>
            </div>
            <ul className="hero-points">
              <li>Led by an ACCA professional</li>
              <li>UK hours, 09:00 to 17:30</li>
              <li>Xero, QuickBooks, Sage</li>
            </ul>
          </div>

          {/* stack of finished work, drawn in CSS */}
          <div className="stack" aria-hidden="true">
            <div className="sheet sheet-3">
              <span className="sheet-label">Year-end accounts</span>
              <b>Draft ready</b>
              <span className="bars">
                <i style={{ width: "88%" }} />
                <i style={{ width: "64%" }} />
                <i style={{ width: "76%" }} />
              </span>
            </div>
            <div className="sheet sheet-2">
              <span className="sheet-label">VAT return · Q3</span>
              <b>Ready for your approval</b>
              <span className="boxes">
                <span>Box 1</span>
                <span>Box 4</span>
                <span>Box 6</span>
              </span>
            </div>
            <div className="sheet sheet-1">
              <span className="sheet-label">Bank reconciliation</span>
              <div className="rec">
                <div>
                  <small>Matched</small>
                  <b>142</b>
                </div>
                <div>
                  <small>Queries</small>
                  <b className="red">1</b>
                </div>
                <div>
                  <small>Status</small>
                  <b className="green">Reconciled</b>
                </div>
              </div>
              <span className="stamp">Checked ✓</span>
            </div>
            <p className="stack-note">Sample work, names and figures are made up</p>
          </div>
        </section>

        {/* 2. Promises */}
        <section className="promises" aria-label="Why Stefto Global">
          {PROMISES.map((p, i) => (
            <div key={p.title}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <h2>{p.title}</h2>
              <p>{p.text}</p>
            </div>
          ))}
        </section>

        {/* 3. Services */}
        <section id="services" className="block">
          <div className="block-head">
            <p className="eyebrow">What we do</p>
            <h2>
              Five services. <i>Take one, or all five.</i>
            </h2>
          </div>
          <ServicesTabs />
        </section>

        {/* 4. Process */}
        <section id="process" className="process">
          <div className="block-head">
            <p className="eyebrow eyebrow-light">How it works</p>
            <h2>
              Four steps, <i>two pairs of eyes.</i>
            </h2>
          </div>
          <ol className="steps">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <span className="step-n">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 5. Hours */}
        <section id="hours" className="hours">
          <div className="hours-left">
            <p className="eyebrow">Our hours</p>
            <h2>
              We keep <i>UK office hours.</i>
            </h2>
            <p>Our team works on UK time, so we are there for your calls and queries during your working day.</p>
            <UkClock />
          </div>
          <div className="hours-big" aria-label="09:00 to 17:30 UK time">
            <span>09:00</span>
            <span className="hours-to">to</span>
            <span>17:30</span>
            <small>UK time</small>
          </div>
        </section>

        {/* 6. Team */}
        <section id="team" className="block">
          <div className="block-head">
            <p className="eyebrow">The people</p>
            <h2>
              Accountable <i>for your work.</i>
            </h2>
          </div>
          <ul className="team">
            {TEAM.map((p) => (
              <li key={p.name}>
                <div className="team-photo">
                  {p.photo ? <img src={p.photo} alt={p.name} loading="lazy" /> : <span aria-hidden="true">{initials(p.name)}</span>}
                </div>
                <h3>{p.name}</h3>
                <p>{p.role}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* 7. Group */}
        <section className="group">
          <p className="eyebrow eyebrow-light">Part of the Stefto Group</p>
          <h2>A group that has served banks, NBFCs and consumer brands since 2007.</h2>
          <dl className="group-stats">
            <div>
              <dt>2,200+</dt>
              <dd>people</dd>
            </div>
            <div>
              <dt>2007</dt>
              <dd>founded</dd>
            </div>
            <div>
              <dt>11+</dt>
              <dd>offices</dd>
            </div>
            <div>
              <dt>25+</dt>
              <dd>clients</dd>
            </div>
          </dl>
        </section>

        {/* 8. FAQ */}
        <section id="faq" className="block faq">
          <div className="block-head">
            <p className="eyebrow">Questions</p>
            <h2>
              Asked <i>first.</i>
            </h2>
          </div>
          <div className="faq-list">
            {FAQS.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* 9. Contact */}
        <section id="contact" className="contact">
          <div className="contact-copy">
            <p className="eyebrow eyebrow-light">Get started</p>
            <h2>
              Hand us your <i>messiest month.</i>
            </h2>
            <p>Judge the result before you commit.</p>
            <a href={`mailto:${EMAIL}`} className="contact-mail">
              {EMAIL}
            </a>
          </div>
          <ContactForm />
        </section>
      </main>

      <footer className="foot">
        <div className="foot-inner">
          <div className="foot-brand">
            <img src="/images/stefto-logo.png" alt="" width={34} height={34} />
            <span>
              <b>Stefto Global</b> · Part of the Stefto Group
            </span>
          </div>
          <p>Stefto is the trade name of Incredible Management Services (India) Private Limited.</p>
          <p className="foot-copy">© 2026 Stefto Global</p>
        </div>
      </footer>
    </>
  );
}
