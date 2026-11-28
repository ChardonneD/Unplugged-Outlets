import { Link } from "react-router-dom";
import { Printer, Sparkles, Users, ShieldCheck, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-sage/10 text-sage mb-4">
            December Release • Instant Digital Download
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight leading-[1.15] mb-6">
            Put down the screens. Pick up a pencil.
          </h1>
          <p className="text-lg text-zinc-600 leading-relaxed mb-8">
            Low-ink, print-at-home coloring booklets and word searches crafted
            for kids, parents, and adults. Engineered to print cleanly on any
            home printer without draining your ink cartridge.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-ink text-white px-6 py-3.5 rounded-lg font-medium hover:bg-zinc-800 transition"
            >
              <span>Browse Holiday Booklets</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/free-sample"
              className="inline-flex items-center gap-2 bg-white border border-zinc-300 text-ink px-6 py-3.5 rounded-lg font-medium hover:border-ink transition"
            >
              <span>Try a Free Sample Page</span>
            </Link>
          </div>
        </div>

        {/* Watermarked Booklet Preview Card */}
        <div className="bg-white border-2 border-ink rounded-2xl p-6 sm:p-8 shadow-[6px_6px_0px_#18181B] relative overflow-hidden">
          <div className="border border-dashed border-zinc-300 rounded-xl p-6 text-center relative select-none">
            {/* Diagonal Anti-Piracy Watermark Overlay */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center -rotate-12 opacity-20">
              <span className="text-2xl font-bold tracking-widest uppercase text-zinc-800 border-2 border-zinc-800 px-4 py-1">
                @[InstagramHandle] • PREVIEW
              </span>
            </div>

            <p className="text-xs uppercase tracking-widest text-zinc-500 mb-2">
              12-Page Printable PDF • 8.5" × 11"
            </p>
            <h2 className="font-serif text-2xl font-bold mb-2">
              Holiday Unplugged
            </h2>
            <p className="text-sm text-zinc-600 mb-6">
              Winter Coloring & Scaling Word Search Booklet
            </p>

            {/* Sample Mini Grid Preview */}
            <div className="grid grid-cols-5 gap-1.5 max-w-[200px] mx-auto font-mono text-sm font-bold border border-ink p-3 bg-paper mb-6">
              {["C", "O", "C", "O", "A", "S", "N", "O", "W", "Y", "P", "E", "A", "C", "E", "G", "I", "F", "T", "S", "W", "I", "N", "T", "R"].map(
                (letter, idx) => (
                  <span key={idx} className="py-1">
                    {letter}
                  </span>
                )
              )}
            </div>

            <div className="flex items-center justify-between text-xs text-zinc-500 border-t border-zinc-200 pt-4">
              <span>5 Coloring Sheets + 4 Puzzles</span>
              <span className="font-bold text-ink text-sm">$7.00</span>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props Strip */}
      <section className="border-y border-zinc-200 bg-white py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex gap-4">
            <Printer className="w-6 h-6 text-sage shrink-0 mt-1" />
            <div>
              <h3 className="font-serif font-bold text-lg mb-1">
                Under 15% Ink Coverage
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Pure black line art on crisp white backgrounds—zero heavy gray
                shading or toner-draining solid fills.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <Users className="w-6 h-6 text-clay shrink-0 mt-1" />
            <div>
              <h3 className="font-serif font-bold text-lg mb-1">
                Multi-Generational Table Appeal
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Every booklet pairs bold-line pages for young kids with
                intricate mandalas and 8-direction puzzles for adults.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <ShieldCheck className="w-6 h-6 text-ink shrink-0 mt-1" />
            <div>
              <h3 className="font-serif font-bold text-lg mb-1">
                Print Unlimited Family Copies
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Download once and print as many copies as you need for family
                gatherings, road trips, or your classroom.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6-Month Seasonal Roadmap Preview */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Sparkles className="w-6 h-6 text-clay mx-auto mb-2" />
          <h2 className="font-serif text-3xl font-bold mb-3">
            Designed Around the Calendar
          </h2>
          <p className="text-zinc-600 text-sm">
            New seasonal booklets, puzzles, and analog activity packs drop 3–4
            weeks ahead of every major holiday.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              month: "December",
              title: "Holiday Unplugged",
              desc: "Solstice, Hanukkah, Kwanzaa, Christmas & New Year's Eve countdown puzzles.",
            },
            {
              month: "January",
              title: "The Analog Reset",
              desc: "Cozy winter cabins, geometric mandalas & 30-day screen-free habit trackers.",
            },
            {
              month: "February",
              title: "Heritage & Connection",
              desc: "Black History Month figures, Lunar New Year motifs & side-by-side family booklets.",
            },
          ].map((item) => (
            <div
              key={item.month}
              className="bg-white border border-zinc-200 rounded-xl p-6"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-sage">
                {item.month}
              </span>
              <h3 className="font-serif text-xl font-bold mt-1 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}