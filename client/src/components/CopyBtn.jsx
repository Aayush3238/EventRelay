import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

// Copy-to-clipboard for the long IDs that fill these tables. Brief "copied"
// feedback because there's no other way to know the click registered.
export default function CopyBtn({ value }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      className="inline-flex h-7 w-7 items-center justify-center rounded text-slate-400 hover:bg-slate-100 hover:text-slate-700"
      title="Copy"
      onClick={() => {
        navigator.clipboard.writeText(value);
        setCopied(true);
        setTimeout(() => setCopied(false), 1200);
      }}
    >
      {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
    </button>
  );
}
