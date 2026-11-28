import { useState } from "react";
import { Download, CheckCircle2, Printer, FileText } from "lucide-react";

export default function FreeSample() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    // Connect to Formspree, ConvertKit, or MailerLite endpoint here
    setSubmitted(true);
  };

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
          Want to see how crisp our 300 DPI line art looks on your home printer?
          Enter your email below to receive a complimentary 2-page PDF sampler
          (1 winter coloring sheet + 1 mini word search) and get notified when
          new seasonal booklets drop.
        </p>

        {submitted ? (
          <div className="bg-sage/10 border border-sage text-sage rounded-xl p-5 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-bold">Your sample pack is on the way!</p>
              <p className="mt-1">
                Check <strong>{email}</strong> for your instant 300 DPI PDF
                download link.
              </p>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-lg"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="flex-1 px-4 py-3 rounded-lg border border-zinc-300 focus:outline-none focus:border-ink text-sm"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-ink text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-zinc-800 transition"
            >
              <Download className="w-4 h-4" />
              <span>Send Free Sampler</span>
            </button>
          </form>
        )}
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
              <strong>@[InstagramHandle]</strong> for custom church, camp, or
              senior center rates.
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}