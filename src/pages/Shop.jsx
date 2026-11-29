import { useState } from "react";
import { PRODUCTS } from "../data/products";
import { Check, ExternalLink } from "lucide-react";

const CATEGORIES = ["All", "Booklets", "Coloring Pages", "Word Searches"];

function ProductPreview({ product }) {
  const isMandala = product.id === "snowflake-mandala-pack";
  const isKidsPack = product.id === "cozy-winter-kids-pack";
  const isWordSearch = product.id === "december-word-search-bundle";

  return (
    <div
      role="img"
      aria-label={`Illustrative preview for ${product.title}`}
      className="mb-6 flex h-48 items-center justify-center overflow-hidden rounded-xl bg-[#f2f0e9] p-4"
    >
      <div className="relative flex h-full w-full max-w-sm items-center justify-center">
        <div className="absolute left-1/2 top-1/2 h-36 w-28 -translate-x-[62%] -translate-y-1/2 rotate-[-8deg] rounded-sm border border-zinc-200 bg-white p-3 shadow-sm">
          <div className="h-full border border-zinc-200 p-2 text-center">
            <div className="mx-auto mb-2 h-1 w-8 rounded bg-sage/40" />
            {isWordSearch ? (
              <div className="grid grid-cols-6 gap-px text-[5px] leading-none text-zinc-700">
                {"WINTERCOZYFROSTBAKINGSNOW"
                  .split("")
                  .map((letter, index) => <span key={index}>{letter}</span>)}
              </div>
            ) : isMandala ? (
              <svg viewBox="0 0 100 100" className="mx-auto h-16 w-16" aria-hidden="true">
                <g fill="none" stroke="#18181b" strokeWidth="1.5">
                  {Array.from({ length: 8 }, (_, index) => (
                    <ellipse
                      key={index}
                      cx="50"
                      cy="31"
                      rx="8"
                      ry="20"
                      transform={`rotate(${index * 45} 50 50)`}
                    />
                  ))}
                  <circle cx="50" cy="50" r="8" />
                  <circle cx="50" cy="50" r="3" />
                </g>
              </svg>
            ) : isKidsPack ? (
              <svg viewBox="0 0 100 100" className="mx-auto h-16 w-16" aria-hidden="true">
                <g fill="none" stroke="#18181b" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
                  <path d="M25 42h50l-5 38H30zM22 35h56v8H22zM75 48h7a10 10 0 0 1 0 20h-9" />
                  <path d="M39 32c-5-7 5-8 0-15M53 32c-5-7 5-8 0-15M67 32c-5-7 5-8 0-15" />
                  <circle cx="43" cy="56" r="2" fill="#18181b" />
                  <circle cx="58" cy="56" r="2" fill="#18181b" />
                  <path d="M44 67q7 7 14 0" />
                </g>
              </svg>
            ) : (
              <>
                <p className="font-serif text-[8px] font-bold leading-tight">
                  Winter Activity
                </p>
                <svg viewBox="0 0 100 70" className="mx-auto mt-1 h-12 w-14" aria-hidden="true">
                  <path d="M50 8 24 58h52L50 8Zm0 17L33 58h34L50 25Zm0 17L42 58h16L50 42Z" fill="none" stroke="#18181b" strokeWidth="2" />
                  <path d="M50 8v50M24 58h52" stroke="#18181b" strokeWidth="2" />
                </svg>
                <div className="mx-auto mt-1 h-px w-12 bg-zinc-300" />
                <div className="mx-auto mt-1 h-px w-9 bg-zinc-200" />
              </>
            )}
          </div>
        </div>
        <div className="absolute left-1/2 top-1/2 h-36 w-28 translate-x-[2%] -translate-y-1/2 rotate-[7deg] rounded-sm border border-zinc-200 bg-white p-3 shadow-sm">
          <div className="h-full border border-zinc-200 p-2">
            <div className="mb-2 h-1 w-10 rounded bg-clay/40" />
            {isWordSearch ? (
              <div className="space-y-1">
                {Array.from({ length: 5 }, (_, index) => (
                  <div key={index} className="h-px bg-zinc-200" />
                ))}
              </div>
            ) : (
              <>
                <div className="h-1 w-full rounded bg-zinc-100" />
                <div className="mt-1 h-1 w-4/5 rounded bg-zinc-100" />
                <div className="mt-3 flex justify-center">
                  <span className="h-10 w-10 rounded-full border border-zinc-300" />
                </div>
                <div className="mx-auto mt-2 h-1 w-8 rounded bg-zinc-100" />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts =
    selectedCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
      <div className="max-w-2xl mb-10">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold mb-3">
          Printable Shop
        </h1>
        <p className="text-zinc-600">
          Instant 300 DPI PDF downloads. Print on standard 8.5" × 11" paper at
          home—no shipping delays, no subscription required.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-10">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition ${
              selectedCategory === category
                ? "bg-ink text-white"
                : "bg-white border border-zinc-300 text-zinc-700 hover:border-ink"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Product Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-ink transition"
          >
            <div>
              <ProductPreview product={product} />

              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded bg-sage/10 text-sage">
                  {product.badge}
                </span>
                <span className="text-xs font-medium text-zinc-500">
                  {product.ageRange} • {product.pages} Pages
                </span>
              </div>

              <h2 className="font-serif text-2xl font-bold mb-2">
                {product.title}
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed mb-6">
                {product.description}
              </p>

              <ul className="space-y-2 mb-8">
                {product.features.map((feat, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-2 text-xs text-zinc-700"
                  >
                    <Check className="w-4 h-4 text-sage shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-zinc-100 flex items-center justify-between">
              <div>
                <span className="text-xs text-zinc-500 block">Instant PDF</span>
                <span className="text-2xl font-bold">{product.price}</span>
              </div>
              <a
                href={product.checkoutUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-ink text-white px-5 py-3 rounded-lg text-sm font-medium hover:bg-zinc-800 transition"
              >
                <span>Get Instant Access</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}