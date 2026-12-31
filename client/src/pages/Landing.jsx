import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Webhook,
  Check,
  ArrowRight,
  Terminal,
  WifiOff,
  Clock3,
  AlertTriangle,
  Database,
  Zap,
  Copy as CopyIcon,
  TrendingUp,
  RotateCcw,
  ChevronRight,
  Lock,
  X,
  Braces,
  ShieldCheck,
} from 'lucide-react';
import { token } from '../lib/auth';
import Badge from '../components/Badge';

// ─── Landing page (public, scrollable) ───────────────────────────────────
// Explains the problem EventRelay solves, how it works, and why it's
// reliable — in that order, because nobody cares about features before
// they feel the pain.
export default function Landing() {
  const [activeSection, setActiveSection] = useState('');
  // Scroll reveal: sections/cards fade up as they enter the viewport.
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Scroll-spy: highlight the nav link for the section currently in view.
  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        }),
      { rootMargin: '-40% 0px -55% 0px' },
    );
    ['problem', 'how', 'reliability', 'developers'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });
    return () => spy.disconnect();
  }, []);

  const navLinkCls = (id) =>
    `relative px-1 py-1 transition-colors ${
      activeSection === id ? 'font-semibold text-orange-700' : 'hover:text-slate-900'
    }`;
  const NavAnchor = ({ id, children }) => (
    <a href={`#${id}`} className={navLinkCls(id)}>
      {children}
      <span
        className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-orange-600 transition-opacity ${activeSection === id ? 'opacity-100' : 'opacity-0'}`}
      />
    </a>
  );

  // Logged-in users can also browse the landing page — they just get a
  // "Dashboard" button in the nav instead of Sign in / Get started.
  const loggedIn = Boolean(token());

  const problems = [
    {
      icon: WifiOff,
      title: 'Receiver is down',
      text: 'Your warehouse service is deploying. The order event is gone — unless someone retries it.',
    },
    {
      icon: Clock3,
      title: 'Requests time out',
      text: 'A slow downstream silently eats the request. Was it processed? You will never know.',
    },
    {
      icon: AlertTriangle,
      title: 'HTTP 500s happen',
      text: 'A brief bug in one service should not mean a lost payment, shipment, or signup.',
    },
    {
      icon: Database,
      title: 'Redis goes away',
      text: 'Queue flushed or restarted? Jobs that only live in Redis disappear with it.',
    },
    {
      icon: Zap,
      title: 'Workers crash mid-delivery',
      text: 'The process dies after the POST but before recording it. Did it send? Unknown.',
    },
    {
      icon: CopyIcon,
      title: 'Duplicate submissions',
      text: 'Retries and double-clicks create two events, two deliveries, and double processing.',
    },
    {
      icon: TrendingUp,
      title: 'Traffic spikes',
      text: '10,000 events at once can overwhelm receivers that were fine at 10.',
    },
    {
      icon: RotateCcw,
      title: 'No way to replay',
      text: "Yesterday's failed delivery needs manual database surgery to send again.",
    },
  ];

  const steps = [
    {
      n: '01',
      title: 'Producer submits',
      text: 'Your app POSTs one event with an API key. EventRelay validates it and checks the idempotency key.',
    },
    {
      n: '02',
      title: 'Atomic fan-out',
      text: 'Event, one delivery per subscribed endpoint, and outbox rows commit in a single Postgres transaction — or not at all.',
    },
    {
      n: '03',
      title: 'Outbox → queue',
      text: 'A dispatcher publishes due outbox rows to BullMQ. If Redis is down, rows wait in Postgres and drain later.',
    },
    {
      n: '04',
      title: 'Signed delivery',
      text: 'Workers claim deliveries with expiring leases, sign with HMAC-SHA256, POST with a timeout, and record every attempt.',
    },
  ];

  const compare = [
    ['Receiver temporarily down', 'Event lost', 'Retried with backoff until it lands'],
    [
      'Worker crashes mid-send',
      'Unknown state, stuck forever',
      'Lease expires → attempt marked worker_lost → re-sent',
    ],
    ['Redis wiped', 'Queued jobs gone', 'Outbox in Postgres + explicit recovery command'],
    ['Same event submitted twice', 'Duplicate deliveries', 'Idempotency key returns the original event'],
    ['"Did they get it?"', 'Guesswork and log archaeology', 'Every attempt stored: status, timing, response'],
    ['Forged webhook', 'Trusted blindly', 'HMAC signature your receiver can verify'],
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-slate-900">
      {/* ── Nav ── */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-8 px-6 py-3.5">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-orange-600">
              <Webhook className="h-4.5 w-4.5 text-white" />
            </span>
            <span className="text-[15px] font-semibold tracking-tight">EventRelay</span>
          </Link>
          <nav className="hidden items-center gap-6 text-[13px] font-medium text-slate-600 md:flex">
            <NavAnchor id="problem">Problem</NavAnchor>
            <NavAnchor id="how">How it works</NavAnchor>
            <NavAnchor id="reliability">Reliability</NavAnchor>
            <NavAnchor id="developers">Developers</NavAnchor>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            {loggedIn ? (
              <>
                <Link
                  to="/dashboard"
                  className="rounded-md bg-orange-600 px-3.5 py-2 text-[13px] font-medium text-white hover:bg-orange-700"
                >
                  Open dashboard
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-md px-3 py-2 text-[13px] font-medium text-slate-700 hover:bg-slate-100"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  className="rounded-md bg-orange-600 px-3.5 py-2 text-[13px] font-medium text-white hover:bg-orange-700"
                >
                  Get started
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="hero-grid border-b border-stone-200 bg-stone-50">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-emerald-800">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-600" /> At-least-once webhook delivery
            </p>
            <h1 className="font-display mt-5 text-6xl leading-[1.02] tracking-tight text-slate-900 lg:text-7xl">
              Webhooks that <em className="italic text-orange-700">arrive.</em>
              <br />
              Every time.
            </h1>
            <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-slate-600">
              Send <strong className="font-semibold text-slate-900">one event</strong> — EventRelay delivers
              it to
              <strong className="font-semibold text-slate-900"> every subscribed endpoint</strong>, with
              automatic retries when a receiver is down and a full delivery history you can inspect and
              replay.
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-slate-700">
              <li className="flex gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" /> One{' '}
                <code className="font-mono text-xs">POST /v1/events</code> fans out to all your endpoints
              </li>
              <li className="flex gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" /> Automatic retries with backoff —
                root through outages for you
              </li>
              <li className="flex gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" /> Every attempt recorded: status,
                timing, response, replay
              </li>
            </ul>
            <p className="font-hand mt-3 -rotate-1 text-xl text-orange-800">
              no silent data loss. ever. (well — read the fine print ↓)
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to={loggedIn ? '/dashboard' : '/register'}
                className="flex items-center gap-2 rounded-md bg-orange-600 px-5 py-3 text-sm font-medium text-white hover:bg-orange-700"
              >
                {loggedIn ? 'Open dashboard' : 'Create free account'} <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#how"
                className="rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 hover:border-slate-400"
              >
                How it works
              </a>
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-slate-200 pt-6">
              {[
                ['6', 'max attempts per delivery'],
                ['~5s → 80s', 'jittered backoff schedule'],
                ['100%', 'attempts recorded & replayable'],
              ].map(([v, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="tnum text-xl font-semibold">{v}</dd>
                  <dd className="mt-0.5 text-xs text-slate-500">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Terminal / delivery log panel */}
          <div className="relative">
            <div className="font-hand absolute -top-9 right-2 z-10 rotate-3 rounded border border-amber-300 bg-amber-50 px-3 py-1 text-lg text-amber-900 shadow-sm">
              billing retried twice, then landed ✓
            </div>
            <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900 shadow-xl">
              <div className="flex items-center gap-2 border-b border-slate-800 px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <span className="ml-2 flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                  <Terminal className="h-3.5 w-3.5" /> ingest + delivery log
                </span>
              </div>
              <pre className="whitespace-pre-wrap break-words p-4 font-mono text-[12px] leading-relaxed text-slate-300">
                {`$ curl -X POST /v1/events \\
  -H "X-API-Key: er_live_..." \\
  -d '{"type":"order.created","data":{"orderId":"ORD-1001"}}'
→ 202 { "deliveriesCreated": 3 }`}
                <span className="caret-blink text-emerald-400">▋</span>
              </pre>
              <ul className="space-y-px border-t border-slate-800 bg-slate-800/50 p-3 font-mono text-[11px]">
                {[
                  ['warehouse.example.com', 'succeeded', '200 · 142ms'],
                  ['billing.example.com', 'retrying', '503 · attempt 2/6'],
                  ['analytics.example.com', 'succeeded', '200 · 89ms'],
                ].map(([host, st, meta], i) => (
                  <li
                    key={host}
                    className="log-item flex items-center gap-3 rounded bg-slate-900 px-3 py-2"
                    style={{ animationDelay: `${0.3 + i * 0.35}s` }}
                  >
                    <Badge status={st} />
                    <span className="truncate text-slate-300">{host}</span>
                    <span className="tnum ml-auto shrink-0 text-slate-500">{meta}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Event-type ticker ── */}
      <div className="overflow-hidden border-b border-stone-200 bg-white py-3">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap font-mono text-[11px] uppercase tracking-widest text-slate-400">
          {[...Array(2)].map((_, dup) => (
            <span key={dup} className="flex gap-10">
              {[
                'order.created',
                'payment.succeeded',
                'user.signup',
                'invoice.paid',
                'shipment.delivered',
                'subscription.cancelled',
                'refund.issued',
                'inventory.low',
              ].map((t) => (
                <span key={t} className="flex items-center gap-10">
                  <span>{t}</span>
                  <span className="h-1 w-1 rounded-full bg-orange-500" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ── Problem ── */}
      <section id="problem" className="reveal mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
        <p className="font-mono text-[11px] uppercase tracking-widest text-orange-700">
          [ 01 ] — The problem
        </p>
        <h2 className="font-display mt-2 max-w-2xl text-4xl tracking-tight text-slate-900">
          Webhooks fail in boring ways.{' '}
          <em className="italic text-slate-500">And boring failures lose data.</em>
        </h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-600">
          Direct HTTP POSTs from your app to other services break the moment anything hiccups — and in a
          distributed system, something always hiccups.
          <span className="font-hand ml-2 text-lg text-orange-800">the usual suspects ↓</span>
        </p>
        <div className="mt-10 border-t border-slate-200">
          {problems.map((p, i) => (
            <article
              key={p.title}
              className="group grid grid-cols-[3rem_2rem_1fr] items-baseline gap-3 border-b border-slate-200 py-4 transition hover:bg-white sm:grid-cols-[4rem_2rem_14rem_1fr] sm:gap-4"
            >
              <span className="font-mono text-xs text-slate-400 transition group-hover:text-orange-700">
                [{String(i + 1).padStart(2, '0')}]
              </span>
              <p.icon className="h-4.5 w-4.5 self-center text-rose-400 transition group-hover:text-rose-600" />
              <h3 className="text-sm font-semibold">{p.title}</h3>
              <p className="col-span-3 text-[13px] leading-relaxed text-slate-600 sm:col-span-1">{p.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── How it works ── */}
      <section
        id="how"
        className="reveal scroll-mt-20 border-y border-stone-800 bg-stone-950 py-20 text-slate-100"
      >
        <div className="mx-auto max-w-6xl px-6">
          <p className="font-mono text-[11px] uppercase tracking-widest text-amber-400">
            [ 02 ] — How it works
          </p>
          <h2 className="font-display mt-2 max-w-2xl text-4xl tracking-tight">
            Four steps. <em className="italic text-emerald-300">Zero silent data loss.</em>
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((s, i) => (
              <article key={s.n} className="relative rounded-lg border border-stone-700 bg-stone-900/60 p-5">
                <p className="font-mono text-[11px] text-amber-400">{s.n}</p>
                <h3 className="mt-2 text-[15px] font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-stone-300">{s.text}</p>
                {i < steps.length - 1 && (
                  <ChevronRight className="absolute -right-3 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 text-slate-600 xl:block" />
                )}
              </article>
            ))}
          </div>
          <p className="mt-8 flex flex-wrap items-center gap-2 text-sm text-slate-400">
            <Lock className="h-4 w-4 text-amber-400" />
            Every delivery is HMAC-SHA256 signed. Postgres is the source of truth — Redis is only a to-do
            list. Duplicates are possible by design (at-least-once); receivers dedupe on the delivery ID.
          </p>
        </div>
      </section>

      {/* ── Reliability ── */}
      <section id="reliability" className="reveal mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
        <p className="font-mono text-[11px] uppercase tracking-widest text-orange-700">
          [ 03 ] — Reliability
        </p>
        <h2 className="font-display mt-2 text-4xl tracking-tight">
          Direct POST <em className="italic text-slate-400">vs</em> EventRelay
        </h2>
        <div className="mt-8 overflow-hidden rounded-lg border border-slate-200">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 text-left font-mono text-[11px] uppercase tracking-widest text-slate-500">
                <th className="px-5 py-3">Scenario</th>
                <th className="px-5 py-3">Direct POST from your app</th>
                <th className="px-5 py-3">With EventRelay</th>
              </tr>
            </thead>
            <tbody>
              {compare.map(([a, b, c], i) => (
                <tr key={a} className={i % 2 ? 'bg-slate-50/60' : 'bg-white'}>
                  <td className="px-5 py-3 font-medium">{a}</td>
                  <td className="px-5 py-3">
                    <span className="flex items-center gap-1.5 text-rose-600">
                      <X className="h-3.5 w-3.5 shrink-0" />
                      {b}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span className="flex items-center gap-1.5 text-emerald-700">
                      <Check className="h-3.5 w-3.5 shrink-0" />
                      {c}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <h3 className="text-sm font-semibold">Retry schedule — exponential backoff + jitter</h3>
            <p className="mt-1 text-[13px] text-slate-600">
              Network errors, timeouts, 408/425/429 and 5xx retry. Other 4xx fail permanently instead of
              hammering your endpoint.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {['Attempt 1 · now', '≈5s', '≈10s', '≈20s', '≈40s', '≈80s'].map((s, i) => (
                <span key={s} className="flex items-center gap-2">
                  <span
                    className={`rounded border px-2.5 py-1 font-mono text-[11px] ${i === 0 ? 'border-emerald-700 bg-orange-600 text-white' : 'border-slate-200 bg-slate-50 text-slate-700'}`}
                  >
                    {s}
                  </span>
                  {i < 5 && <ArrowRight className="h-3.5 w-3.5 text-slate-400" />}
                </span>
              ))}
            </div>
            <p className="mt-3 font-mono text-[11px] text-slate-500">
              capped at 1h · Retry-After honoured · max 6 attempts (configurable)
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <h3 className="text-sm font-semibold">Crash & outage recovery</h3>
            <ul className="mt-3 space-y-2.5 text-[13px] text-slate-600">
              <li className="flex gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                Worker dies mid-delivery → lease expires → attempt marked{' '}
                <code className="font-mono text-xs">worker_lost</code> → re-sent automatically.
              </li>
              <li className="flex gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                Redis down at ingest → outbox rows wait in Postgres, drain when it returns.
              </li>
              <li className="flex gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                Redis wiped → recovery command rebuilds the queue from the database.
              </li>
              <li className="flex gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                Failed delivery? One-click replay starts a new attempt cycle, history preserved.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── Developers ── */}
      <section id="developers" className="reveal scroll-mt-20 border-y border-stone-200 bg-stone-50 py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-2">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-orange-700">
              [ 04 ] — Developers
            </p>
            <h2 className="font-display mt-2 text-4xl tracking-tight">
              Two integrations. <em className="italic text-orange-700">Ten minutes.</em>
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
              Send events with your API key, and verify signed webhooks on the receiving side. No SDK required
              — plain HTTPS in, plain HTTPS out.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-600">
              <li className="flex gap-2">
                <Braces className="mt-0.5 h-4 w-4 shrink-0 text-orange-700" />
                Idempotency-Key header makes producer retries safe by default.
              </li>
              <li className="flex gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-orange-700" />
                X-EventRelay-Signature: HMAC-SHA256 over timestamp + raw body.
              </li>
              <li className="flex gap-2">
                <Terminal className="mt-0.5 h-4 w-4 shrink-0 text-orange-700" />
                Full attempt history and OpenAPI docs in the dashboard.
              </li>
            </ul>
            <Link
              to={loggedIn ? '/dashboard' : '/register'}
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-orange-600 px-5 py-3 text-sm font-medium text-white hover:bg-orange-700"
            >
              {loggedIn ? 'Open dashboard' : 'Get your API key'} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
            <div className="border-b border-slate-800 px-4 py-2.5 font-mono text-[11px] text-slate-400">
              verify-signature.js
            </div>
            <pre className="whitespace-pre-wrap break-words p-4 font-mono text-[12px] leading-relaxed text-slate-300">
              {`import crypto from 'node:crypto';

const expected = crypto
  .createHmac('sha256', SIGNING_SECRET)
  .update(timestamp + '.' + rawBody)
  .digest('hex');

const ok = crypto.timingSafeEqual(
  Buffer.from(expected, 'hex'),
  Buffer.from(v1, 'hex')
);
// + dedupe on X-EventRelay-Delivery-Id`}
            </pre>
          </div>
        </div>
      </section>

      {/* ── CTA + footer ── */}
      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Stop losing webhooks.</h2>
        <p className="mx-auto mt-3 max-w-xl text-[15px] text-slate-600">
          Create an account, add an endpoint, send one event — and watch the delivery log do the worrying for
          you.
        </p>
        <Link
          to={loggedIn ? '/dashboard' : '/register'}
          className="mt-8 inline-flex items-center gap-2 rounded-md bg-orange-600 px-6 py-3 text-sm font-medium text-white hover:bg-orange-700"
        >
          {loggedIn ? 'Open dashboard' : 'Create free account'} <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-6 py-6 text-[13px] text-slate-500">
          <span className="flex items-center gap-2">
            <Webhook className="h-4 w-4 text-orange-700" /> EventRelay
          </span>
          <span className="font-mono text-[11px]">
            at-least-once delivery · Postgres source of truth · signed webhooks
          </span>
          <span className="ml-auto flex gap-5">
            <a className="hover:text-slate-900" href="#problem">
              Problem
            </a>
            <a className="hover:text-slate-900" href="#how">
              How it works
            </a>
            <Link className="hover:text-slate-900" to="/login">
              Sign in
            </Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
