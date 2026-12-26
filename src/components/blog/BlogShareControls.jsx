import { useState } from 'react';
import { Check, Link2, Printer, Share2 } from 'lucide-react';

export function BlogShareControls({ title, url }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        // User cancelled share sheet
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2 print:hidden">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 rounded-full border border-[#0A5424]/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#062E14] transition-colors hover:border-[#0A5424] hover:bg-[#E6F1EA]/60"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#0A5424]" aria-hidden="true" />
            Copied Link
          </>
        ) : (
          <>
            <Link2 className="h-3.5 w-3.5 text-[#0A5424]" aria-hidden="true" />
            Copy Link
          </>
        )}
      </button>

      <button
        type="button"
        onClick={handleNativeShare}
        className="inline-flex items-center gap-1.5 rounded-full border border-[#0A5424]/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#062E14] transition-colors hover:border-[#0A5424] hover:bg-[#E6F1EA]/60"
      >
        <Share2 className="h-3.5 w-3.5 text-[#0A5424]" aria-hidden="true" />
        Share
      </button>

      <button
        type="button"
        onClick={() => window.print()}
        className="hidden items-center gap-1.5 rounded-full border border-[#0A5424]/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#062E14] transition-colors hover:border-[#0A5424] hover:bg-[#E6F1EA]/60 sm:inline-flex"
      >
        <Printer className="h-3.5 w-3.5 text-[#0A5424]" aria-hidden="true" />
        Print
      </button>
    </div>
  );
}
