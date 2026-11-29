import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Pencil, Menu, X, Camera } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop Printables", path: "/shop" },
    { name: "Free Sample & Print Guide", path: "/free-sample" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-paper/95 backdrop-blur border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-lg border-2 border-ink flex items-center justify-center bg-white group-hover:bg-ink group-hover:text-white transition">
            <Pencil className="w-4 h-4" />
          </div>
          <div>
            <span className="font-serif font-bold text-lg tracking-tight block leading-none">
              Unplugged Outlets
            </span>
            <span className="text-[11px] uppercase tracking-widest text-zinc-500">
              Screen-Free Printables
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition ${
                pathname === link.path
                  ? "text-sage underline underline-offset-8 decoration-2"
                  : "text-zinc-600 hover:text-ink"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <a
            href="https://instagram.com/unpluggedprints"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium px-3.5 py-1.5 rounded-full border border-ink hover:bg-ink hover:text-white transition"
          >
            <Camera className="w-4 h-4" />
            <span>@unpluggedprints</span>
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-ink"
          aria-label="Toggle Menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      {open && (
        <div className="md:hidden bg-paper border-b border-zinc-200 px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className="block py-2 text-base font-medium text-ink"
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}