import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
        <div>
          <h3 className="font-serif font-bold text-base mb-2">Unplugged Outlets</h3>
          <p className="text-zinc-600 leading-relaxed">
            Low-ink, print-at-home coloring books and word searches built to
            replace screen time with analog calm for every generation at the
            table.
          </p>
        </div>

        <div>
          <h4 className="font-semibold uppercase tracking-wider text-xs text-zinc-500 mb-3">
            Explore
          </h4>
          <ul className="space-y-2 text-zinc-700">
            <li>
              <Link to="/" className="hover:underline">
                Home & Flagship Booklet
              </Link>
            </li>
            <li>
              <Link to="/shop" className="hover:underline">
                Digital Printable Shop
              </Link>
            </li>
            <li>
              <Link to="/free-sample" className="hover:underline">
                Free Sample & Licensing Terms
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold uppercase tracking-wider text-xs text-zinc-500 mb-3">
            Copyright & Licensing
          </h4>
          <p className="text-zinc-600 text-xs leading-relaxed">
            © {new Date().getFullYear()} Unplugged Outlets. All digital files are
            licensed for Personal & Single-Classroom print use only. Digital
            redistribution or resale is strictly prohibited.
          </p>
        </div>
      </div>
    </footer>
  );
}