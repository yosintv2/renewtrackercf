import {
  ArrowRight,
  Bell,
  Shield,
  LayoutDashboard,
  WalletCards,
  Globe,
  TrendingDown,
  Zap,
  CreditCard,
  Calendar,
  Repeat2,
  BarChart3,
  Sparkles,
  Timer,
  Lock,
  Check,
} from "lucide-react";
import { blogPosts } from "../lib/blog";
import BlogCoverIcon from "./BlogCoverIcon";

type HomeCategory = { key: string; label: string; count: number; examples: string };
type PopularService = { slug: string; name: string; pricing: string; categoryLabel: string };

type Props = {
  trackCount?: number;
  toolCount?: number;
  categories?: HomeCategory[];
  popularServices?: PopularService[];
};

const fallbackCategories: HomeCategory[] = [
  { key: "entertainment", label: "Entertainment", count: 0, examples: "Netflix, Spotify, Disney+, JioHotstar" },
  { key: "tech", label: "Tech & Tools", count: 0, examples: "ChatGPT, Notion, Adobe, Microsoft 365" },
  { key: "financial", label: "Financial", count: 0, examples: "Klarna, Tabby, QuickBooks, Xero" },
  { key: "lifestyle", label: "Lifestyle", count: 0, examples: "Duolingo, Calm, Uber One, Costco" },
  { key: "communication", label: "Communication", count: 0, examples: "Slack, Zoom, Discord Nitro, X Premium" },
  { key: "gaming", label: "Gaming", count: 0, examples: "Xbox Game Pass, PS Plus, EA Play" },
];

const fallbackPopular: PopularService[] = [
  { slug: "netflix", name: "Netflix", pricing: "$6.99–$24.99/mo", categoryLabel: "Entertainment" },
  { slug: "spotify", name: "Spotify", pricing: "$10.99–$19.99/mo", categoryLabel: "Entertainment" },
  { slug: "chatgpt-plus", name: "ChatGPT Plus", pricing: "$20/mo", categoryLabel: "Tech & Tools" },
  { slug: "adobe-creative-cloud", name: "Adobe Creative Cloud", pricing: "$54.99/mo", categoryLabel: "Tech & Tools" },
  { slug: "xbox-game-pass-ultimate", name: "Xbox Game Pass Ultimate", pricing: "$19.99/mo", categoryLabel: "Gaming" },
  { slug: "amazon-prime", name: "Amazon Prime", pricing: "$139/yr", categoryLabel: "Entertainment" },
  { slug: "jiohotstar", name: "JioHotstar", pricing: "₹149–₹899/mo", categoryLabel: "Entertainment" },
  { slug: "yandex-plus", name: "Yandex Plus", pricing: "₽299/mo", categoryLabel: "Entertainment" },
  { slug: "shahid-vip", name: "Shahid VIP", pricing: "$9.99/mo", categoryLabel: "Entertainment" },
];

const categoryIcons: Record<string, typeof Zap> = {
  entertainment: Zap,
  tech: LayoutDashboard,
  financial: CreditCard,
  lifestyle: Sparkles,
  communication: Repeat2,
  gaming: Shield,
};

const mockRows = [
  { name: "Netflix", mark: "N", price: "$15.49", due: "in 3 days", status: "Upcoming", tone: "up" },
  { name: "Spotify", mark: "S", price: "$10.99", due: "in 9 days", status: "Monthly", tone: "calm" },
  { name: "Rent", mark: "R", price: "$1,200.00", due: "in 12 days", status: "Recurring", tone: "calm" },
  { name: "Adobe Creative Cloud", mark: "A", price: "$54.99", due: "in 18 days", status: "Review", tone: "warn" },
  { name: "ChatGPT Plus", mark: "C", price: "$20.00", due: "in 24 days", status: "Monthly", tone: "calm" },
];

const testimonials = [
  { name: "Aryan Mehta", role: "Student, Mumbai", text: "I had no idea I was spending $180 a month on subscriptions until I put them all in one place. Cancelled four I had completely forgotten about.", initials: "AM" },
  { name: "Sophie Laurent", role: "Freelancer, Paris", text: "Rent, Netflix, Adobe CC, and the gym in one clean view. The reminder a week before my card bill is a genuine lifesaver.", initials: "SL" },
  { name: "Kai Tanaka", role: "Developer, Tokyo", text: "Simple, fast, and actually useful. I can see exactly what will hit my card this month without opening five different apps.", initials: "KT" },
];

const faqs = [
  { q: "What can RenewTracker track?", a: "Any recurring payment: streaming and software subscriptions, rent, utilities, credit card bills, BNPL instalments, loan EMIs, domains, insurance, and anything else that bills on a schedule." },
  { q: "How do the reminders work?", a: "Add a subscription with its next billing date. RenewTracker emails you 30, 15, 7, 3, and 1 day before the charge, so you can review, cancel, or budget in time." },
  { q: "Is RenewTracker really free?", a: "Yes. Core tracking, reminders, multi-currency support, and all 17 calculators are free with no credit card required and no time limit." },
  { q: "How many currencies are supported?", a: "34 currencies including USD, EUR, GBP, INR, NPR, AUD, CAD, AED, NGN, BRL, JPY, KRW, and more. Switch freely from your dashboard." },
  { q: "Is my data private and secure?", a: "Your data is stored securely with row-level security so only you can access it. We do not sell data or show ads." },
];

export default function HomeContent({
  trackCount = 615,
  toolCount = 17,
  categories = fallbackCategories,
  popularServices = fallbackPopular,
}: Props) {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="hm-hero" aria-labelledby="hero-title">
        <div className="hm-hero-grid" aria-hidden="true" />
        <div className="rt-page hm-hero-inner">
          <div className="hm-hero-copy">
            <p className="hm-eyebrow">
              <span className="hm-eyebrow-dot" />
              Free forever · No credit card
            </p>
            <h1 id="hero-title">
              Every subscription.
              <br />
              <span className="hm-h1-accent">Under control.</span>
            </h1>
            <p className="hm-hero-sub">
              Every subscription, bill, rent payment, loan, and renewal in one calm dashboard — with a reminder
              before every charge. Built for 34 currencies and {trackCount}+ services.
            </p>
            <div className="hm-hero-actions">
              <a href="/register" className="rt-btn rt-btn--blue rt-btn--lg">
                Start tracking free <ArrowRight size={16} />
              </a>
              <a href="/track" className="rt-btn rt-btn--ghost rt-btn--lg">
                Explore {trackCount}+ services
              </a>
            </div>
            <ul className="hm-trust-row">
              <li><Check size={14} /> {trackCount}+ track pages</li>
              <li><Check size={14} /> {toolCount} free calculators</li>
              <li><Check size={14} /> Email reminders</li>
              <li><Check size={14} /> No credit card</li>
            </ul>
          </div>

          <div className="hm-stage" aria-label="RenewTracker dashboard preview">
            <div className="hm-app">
              <div className="hm-app-bar">
                <div className="hm-dots" aria-hidden="true"><span /><span /><span /></div>
                <div className="hm-url">renewtracker.net/dashboard</div>
                <span className="hm-avatar">A</span>
              </div>
              <div className="hm-app-body">
                <aside className="hm-side" aria-hidden="true">
                  <span className="hm-side-logo">RT</span>
                  <span className="is-active"><LayoutDashboard size={16} /></span>
                  <span><Calendar size={16} /></span>
                  <span><WalletCards size={16} /></span>
                  <span><BarChart3 size={16} /></span>
                  <span><Shield size={16} /></span>
                </aside>
                <div className="hm-main">
                  <div className="hm-hello">
                    <div>
                      <span>Good morning, Alex</span>
                      <h3>Overview</h3>
                    </div>
                    <span className="hm-month">December · Monthly</span>
                  </div>

                  <div className="hm-metric">
                    <div>
                      <span>Total monthly spend</span>
                      <strong>$1,284.37</strong>
                      <small>$15,412.44 billed across the year</small>
                    </div>
                    <svg className="hm-spark" viewBox="0 0 120 44" fill="none" aria-hidden="true">
                      <path d="M2 34 C 14 30, 20 18, 32 22 S 50 36, 62 24 S 84 8, 96 16 S 112 10, 118 4" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                      <path d="M2 34 C 14 30, 20 18, 32 22 S 50 36, 62 24 S 84 8, 96 16 S 112 10, 118 4 L118 44 L2 44 Z" fill="currentColor" opacity="0.1" />
                    </svg>
                  </div>

                  <div className="hm-mini">
                    <div><span>Active</span><strong>12</strong></div>
                    <div><span>Due in 7 days</span><strong>3</strong></div>
                    <div><span>Saved this year</span><strong>$214</strong></div>
                  </div>

                  <div className="hm-list">
                    {mockRows.map((row) => (
                      <div className="hm-row" key={row.name}>
                        <span className="hm-row-mark">{row.mark}</span>
                        <div className="hm-row-name">
                          <strong>{row.name}</strong>
                          <span>{row.price} · {row.due}</span>
                        </div>
                        <span className={`hm-row-badge hm-row-badge--${row.tone}`}>{row.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="hm-float hm-float--a">
              <span className="hm-float-icon"><Bell size={15} /></span>
              <div>
                <strong>Reminder sent</strong>
                <span>Netflix renews in 3 days</span>
              </div>
            </div>
            <div className="hm-float hm-float--b">
              <span className="hm-float-icon"><TrendingDown size={15} /></span>
              <div>
                <strong>Saved $659 / year</strong>
                <span>Adobe CC cancelled</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- MARQUEE ---------- */}
      <div className="hm-marquee" aria-hidden="true">
        <div className="hm-marquee-track">
          {[0, 1].map((copy) => (
            <div className="hm-marquee-group" key={copy}>
              {["Netflix", "Spotify", "ChatGPT Plus", "Adobe Creative Cloud", "Xbox Game Pass", "Disney+", "Apple One", "Notion", "LinkedIn Premium", "JioHotstar", "Yandex Plus", "Shahid VIP", "Showmax", "Amazon Prime"].map((name) => (
                <span key={name}>{name}<i>·</i></span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ---------- STATS ---------- */}
      <section className="hm-stats" aria-label="RenewTracker in numbers">
        <div className="rt-page hm-stats-grid">
          <div className="hm-stat"><strong>{trackCount}+</strong><span>Service track pages</span></div>
          <div className="hm-stat"><strong>{toolCount}</strong><span>Free calculators</span></div>
          <div className="hm-stat"><strong>34</strong><span>Currencies supported</span></div>
          <div className="hm-stat"><strong>$0</strong><span>Forever — no card needed</span></div>
        </div>
      </section>

      {/* ---------- BENTO FEATURES ---------- */}
      <section className="hm-section" id="features">
        <div className="rt-page">
          <div className="hm-section-head">
            <p className="rt-kicker">Why RenewTracker</p>
            <h2>A calmer way to manage <em>recurring money.</em></h2>
            <p>Most people underestimate their subscription spend by more than half. RenewTracker puts every charge on one screen — and speaks up before the charge does.</p>
          </div>

          <div className="hm-bento">
            <article className="hm-tile hm-tile--dark hm-tile--wide">
              <div className="hm-tile-copy">
                <span className="hm-tile-kicker"><Bell size={14} /> Smart reminders</span>
                <h3>We remind you before the money leaves.</h3>
                <p>Five escalating email reminders per subscription — 30, 15, 7, 3, and 1 day before renewal. Enough time to review, cancel, or keep it without a second thought.</p>
              </div>
              <div className="hm-timeline">
                {[
                  { when: "30 days before", label: "Annual renewals review" },
                  { when: "7 days before", label: "Monthly subscriptions" },
                  { when: "3 days before", label: "Price check & final call" },
                  { when: "1 day before", label: "Last reminder" },
                ].map((step, i) => (
                  <div className="hm-timeline-row" key={step.when}>
                    <span className={`hm-timeline-dot ${i === 3 ? "is-last" : ""}`} />
                    <span className="hm-timeline-when">{step.when}</span>
                    <span className="hm-timeline-label">{step.label}</span>
                  </div>
                ))}
              </div>
            </article>

            <article className="hm-tile hm-tile--spend">
              <span className="hm-tile-kicker"><BarChart3 size={14} /> Spend clarity</span>
              <h3>See where it all goes.</h3>
              <p>Monthly and yearly totals broken down by category, so a forgotten $9.99 plan does not hide behind the big ones.</p>
              <div className="hm-bars" aria-hidden="true">
                {[
                  { label: "Living", value: "64%", w: 64 },
                  { label: "Entertainment", value: "18%", w: 18 },
                  { label: "Tech", value: "12%", w: 12 },
                  { label: "Other", value: "6%", w: 6 },
                ].map((b) => (
                  <div className="hm-bar-row" key={b.label}>
                    <span>{b.label}</span>
                    <div className="hm-bar"><i style={{ width: `${b.w}%` }} /></div>
                    <em>{b.value}</em>
                  </div>
                ))}
              </div>
            </article>

            <article className="hm-tile">
              <span className="hm-tile-kicker"><Globe size={14} /> Multi-currency</span>
              <h3>34 currencies, one view.</h3>
              <p>Track services billed in USD, EUR, GBP, INR, AUD, AED, NGN, BRL, and more — switch at any time.</p>
              <div className="hm-currency-row" aria-hidden="true">
                {["USD", "EUR", "GBP", "INR", "AUD", "AED", "NGN", "BRL"].map((c) => <span key={c}>{c}</span>)}
              </div>
            </article>

            <article className="hm-tile hm-tile--ink">
              <span className="hm-tile-kicker"><Lock size={14} /> Privacy first</span>
              <h3>Your money data stays yours.</h3>
              <p>Row-level security means only you can read your account. No ads, no data selling, no dark patterns.</p>
            </article>

            <article className="hm-tile">
              <span className="hm-tile-kicker"><Repeat2 size={14} /> Any recurring bill</span>
              <h3>Not just streaming.</h3>
              <p>Rent, utilities, credit cards, BNPL, EMIs, insurance, domains, and custom bills — anything that repeats belongs here.</p>
              <div className="hm-bill-row" aria-hidden="true">
                <span>Rent</span><span>Credit card</span><span>BNPL</span><span>Insurance</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ---------- STEPS ---------- */}
      <section className="hm-steps-section">
        <div className="rt-page">
          <div className="hm-section-head hm-section-head--row">
            <div>
              <p className="rt-kicker">How it works</p>
              <h2>Three minutes from chaos to <em>clarity.</em></h2>
            </div>
            <a href="/register" className="rt-btn rt-btn--blue">
              Create free account <ArrowRight size={15} />
            </a>
          </div>
          <div className="hm-steps">
            {[
              { n: "01", title: "Add what you pay for", desc: "Pick a category, enter the price and next billing date, or start from a preset for 600+ popular services.", icon: CreditCard },
              { n: "02", title: "See the whole picture", desc: "Your monthly total, yearly total, category split, and what is due this week — all on one calm dashboard.", icon: BarChart3 },
              { n: "03", title: "Get reminded on time", desc: "Email reminders arrive before every charge. Cancel what you do not use, keep what you love, never be surprised again.", icon: Bell },
            ].map((step) => (
              <div className="hm-step" key={step.n}>
                <div className="hm-step-top">
                  <span className="hm-step-num">{step.n}</span>
                  <span className="hm-step-icon"><step.icon size={20} /></span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- DIRECTORY ---------- */}
      <section className="hm-section hm-section--alt">
        <div className="rt-page">
          <div className="hm-section-head hm-section-head--row">
            <div>
              <p className="rt-kicker">Track directory</p>
              <h2>{trackCount}+ services, priced and <em>explained.</em></h2>
              <p>Every track page covers current pricing, billing cycle, whether it is worth it, how to cancel step by step, and how to track the renewal.</p>
            </div>
            <a href="/track" className="rt-btn rt-btn--ghost">All {trackCount}+ track pages <ArrowRight size={15} /></a>
          </div>

          <div className="hm-cats">
            {categories.map((cat) => {
              const Icon = categoryIcons[cat.key] ?? Zap;
              return (
                <a href={`/track#${cat.key}`} className="hm-cat" key={cat.key}>
                  <span className="hm-cat-icon"><Icon size={18} /></span>
                  <div>
                    <h3>{cat.label}</h3>
                    <p>{cat.examples}</p>
                  </div>
                  <span className="hm-cat-count">{cat.count > 0 ? `${cat.count}` : ""}<ChevronRightIcon /></span>
                </a>
              );
            })}
          </div>

          <div className="hm-popular">
            <div className="hm-popular-head">
              <h3>Most tracked this year</h3>
              <span>Updated for 2027</span>
            </div>
            <div className="hm-popular-grid">
              {popularServices.map((s) => (
                <a href={`/track/${s.slug}`} className="hm-pop-link" key={s.slug}>
                  <span className="hm-pop-cat">{s.categoryLabel}</span>
                  <strong>{s.name}</strong>
                  <em>{s.pricing}</em>
                  <span className="hm-pop-arrow"><ArrowRight size={14} /></span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- TESTIMONIALS ---------- */}
      <section className="hm-section">
        <div className="rt-page">
          <div className="hm-section-head hm-section-head--center">
            <p className="rt-kicker">Real people, real savings</p>
            <h2>Loved by people who hate <em>surprise charges.</em></h2>
          </div>
          <div className="hm-quotes">
            {testimonials.map((t) => (
              <figure className="hm-quote" key={t.name}>
                <div className="hm-quote-mark" aria-hidden="true">“</div>
                <blockquote>{t.text}</blockquote>
                <figcaption>
                  <span className="hm-quote-avatar">{t.initials}</span>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- BLOG ---------- */}
      <section className="hm-section hm-section--flush">
        <div className="rt-page">
          <div className="hm-section-head hm-section-head--row">
            <div>
              <p className="rt-kicker">The journal</p>
              <h2>Guides for <em>keeping more</em> of what you earn.</h2>
            </div>
            <a href="/blog" className="rt-btn rt-btn--ghost">All articles <ArrowRight size={15} /></a>
          </div>
          <div className="hm-blog-grid">
            {blogPosts.slice(0, 3).map((post) => (
              <a key={post.slug} href={`/blog/${post.slug}`} className="hm-blog-card">
                <div className="hm-blog-cover"><BlogCoverIcon icon={post.coverEmoji} size="sm" /></div>
                <div className="hm-blog-meta">
                  <span>{post.category}</span>
                  <span><Timer size={12} /> {post.readTime}</span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <span className="hm-blog-read">Read article <ArrowRight size={14} /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="hm-section hm-section--alt" id="faq">
        <div className="rt-page hm-faq-layout">
          <div className="hm-faq-intro">
            <p className="rt-kicker">FAQ</p>
            <h2>Questions, <em>answered.</em></h2>
            <p>Still unsure about something? We read every message and usually reply within 24–48 hours.</p>
            <a href="/contact" className="rt-btn rt-btn--ghost rt-btn--sm">Talk to us <ArrowRight size={14} /></a>
          </div>
          <div className="hm-faq">
            {faqs.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <div className="hm-faq-body">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FINAL CTA ---------- */}
      <section className="hm-cta-wrap">
        <div className="rt-page">
          <div className="hm-cta">
            <span className="hm-cta-mark"><WalletCards size={22} /></span>
            <p className="hm-cta-kicker">Free forever · No limits</p>
            <h2>Stop paying for things<br />you forgot about.</h2>
            <p>Join RenewTracker, add every subscription in a few minutes, and let reminders do the remembering. Your future self will thank you.</p>
            <div className="hm-cta-actions">
              <a href="/register" className="rt-btn rt-btn--light rt-btn--lg">
                Start tracking free <ArrowRight size={16} />
              </a>
              <a href="/tools" className="hm-cta-link">Try the free calculators →</a>
            </div>
            <ul className="hm-cta-points">
              <li><Check size={14} /> Free forever</li>
              <li><Check size={14} /> 34 currencies</li>
              <li><Check size={14} /> Email reminders</li>
              <li><Check size={14} /> No credit card</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

function ChevronRightIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
