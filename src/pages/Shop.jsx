import { useState } from "react";
import { PRODUCTS } from "../data/products";
import { Check, ExternalLink } from "lucide-react";

const CATEGORIES = ["All", "Booklets", "Coloring Pages", "Word Searches"];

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