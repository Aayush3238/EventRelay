import { Webhook, ArrowRight, ShieldCheck, Zap, Activity } from 'lucide-react';

// Split-screen auth (Stitch design): dark branding panel + form panel.
// Shared by Login and Register so both screens look like one product.
export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-[45%] flex-col justify-between bg-slate-900 p-10 text-slate-100 lg:flex">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-orange-600">
            <Webhook className="h-4.5 w-4.5 text-white" />
          </span>
          <span className="text-lg font-semibold tracking-tight">EventRelay</span>
        </div>
        <div>
          <h2 className="max-w-md text-3xl font-semibold leading-tight tracking-tight">
            Webhooks that arrive. Every time.
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
            Reliable webhook delivery with at-least-once semantics, signed payloads, and a full audit trail
            for every attempt.
          </p>
          <div className="mt-8 flex items-center gap-3 font-mono text-[11px] text-slate-400">
            <span className="rounded border border-slate-700 bg-slate-800 px-2 py-1 text-slate-200">
              Producer
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
            <span className="rounded border border-emerald-600/40 bg-orange-600/20 px-2 py-1 text-emerald-200">
              EventRelay
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
            <span className="rounded border border-slate-700 bg-slate-800 px-2 py-1 text-slate-200">
              Your endpoints
            </span>
          </div>
          <ul className="mt-8 space-y-3 text-sm text-slate-400">
            <li className="flex gap-2.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /> Atomic fan-out — event,
              deliveries and outbox commit together.
            </li>
            <li className="flex gap-2.5">
              <Zap className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" /> Exponential backoff with jitter, up
              to 6 attempts.
            </li>
            <li className="flex gap-2.5">
              <Activity className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" /> Every attempt recorded — inspect,
              replay, recover.
            </li>
          </ul>
        </div>
        <pre className="w-full max-w-full whitespace-pre-wrap break-words rounded-lg border border-slate-800 bg-slate-950 p-4 font-mono text-[11px] leading-relaxed text-slate-400">
          {`curl -X POST /v1/events \\
  -H "X-API-Key: er_live_..." \\
  -d '{"type":"order.created","data":{...}}'`}
        </pre>
      </aside>
      <main className="flex flex-1 items-center justify-center bg-slate-50 px-6 py-12">
        <div className="w-full max-w-sm">
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
          <div className="mt-6">{children}</div>
        </div>
      </main>
    </div>
  );
}
