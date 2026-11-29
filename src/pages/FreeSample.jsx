import { Download, CheckCircle2, Printer, FileText } from "lucide-react";

const FREE_SAMPLE_PDF_URL =
  import.meta.env.VITE_FREE_SAMPLE_PDF_URL || "/free-sampler.pdf";

export default function FreeSample() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 space-y-16">
      {/* Lead Magnet Capture Box */}
      <section className="bg-white border-2 border-ink rounded-2xl p-8 sm:p-10 shadow-[6px_6px_0px_#18181B]">
        <span className="inline-block text-xs font-bold uppercase tracking-wider text-clay mb-2">
          Free Printer Test & Sample Sheet
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold mb-4">
          Try a Screen-Free Sample Before You Buy
        </h1>
        <p className="text-zinc-600 leading-relaxed mb-6">
          Open the complimentary two-page PDF sampler to preview the coloring
          sheet and mini word search. Print it now or download a copy for later.
        </p>

        <a
          href={FREE_SAMPLE_PDF_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-ink text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-zinc-800 transition"
        >
          <Download className="w-4 h-4" />
          <span>Open Free PDF Sampler</span>
        </a>
        <p className="mt-3 text-xs text-zinc-500">
          Opens in a new tab with your browser’s print and download controls.
        </p>
      </section>

      {/* Home Printing Settings Guide */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white border border-zinc-200 rounded-xl p-6">
          <div className="flex items-center gap-2.5 mb-3">
            <Printer className="w-5 h-5 text-sage" />
            <h2 className="font-serif text-xl font-bold">
              Recommended Print Settings
            </h2>
          </div>
          <ul className="space-y-2.5 text-sm text-zinc-600">
            <li>
              <strong>Paper Size:</strong> Standard US Letter (8.5" × 11").
            </li>
            <li>
              <strong>Scale:</strong> Select <em>"Fit to Printable Area"</em> or{" "}
              <em>"100% Actual Size"</em> so the 0.5" border stays even.
            </li>
            <li>
              <strong>Paper Weight:</strong> Standard 20 lb copy paper works
              great for pencils and crayons; use 28–32 lb paper if coloring
              with alcohol or water-based markers.
            </li>
            <li>
              <strong>Color Mode:</strong> Black & White / Grayscale.
            </li>
          </ul>
        </div>

        {/* Terms of Use Summary */}
        <div className="bg-white border border-zinc-200 rounded-xl p-6">
          <div className="flex items-center gap-2.5 mb-3">
            <FileText className="w-5 h-5 text-clay" />
            <h2 className="font-serif text-xl font-bold">
              Personal & Classroom License
            </h2>
          </div>
          <ul className="space-y-2.5 text-sm text-zinc-600">
            <li>
              <strong>Allowed:</strong> Unlimited physical printing for your
              home, family holidays, or a single teacher's classroom.
            </li>
            <li>
              <strong>Prohibited:</strong> Uploading PDFs to shared Google
              Drives, Facebook groups, or reselling digital/printed copies.
            </li>
            <li>
              <strong>Need bulk event licensing?</strong> Message{" "}
              <strong>@unpluggedprints</strong> for custom church, camp, or
              senior center rates.
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}