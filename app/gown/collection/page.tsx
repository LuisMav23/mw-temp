"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { gowns } from "@/data/gowns";

type SortOption = "featured" | "rental-low-high" | "rental-high-low" | "name";

const sortLabels: Record<SortOption, string> = {
  featured: "Featured",
  "rental-low-high": "Rental: Low to High",
  "rental-high-low": "Rental: High to Low",
  name: "Name A-Z",
};

const parsePrice = (value?: string) => {
  if (!value) return NaN;
  const digits = value.replace(/[^0-9]/g, "");
  return digits.length ? Number(digits) : NaN;
};

export default function GownCollectionPage() {
  const [collectionFilter, setCollectionFilter] = useState<string>("All");
  const [silhouetteFilter, setSilhouetteFilter] = useState<string>("All");
  const [lengthFilter, setLengthFilter] = useState<string>("All");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [onlyNew, setOnlyNew] = useState<boolean>(false);
  const [sort, setSort] = useState<SortOption>("featured");

  const collections = useMemo(
    () => ["All", ...Array.from(new Set(gowns.map((g) => g.collection)))],
    []
  );
  const silhouettes = useMemo(
    () => ["All", ...Array.from(new Set(gowns.map((g) => g.silhouette)))],
    []
  );
  const lengths = useMemo(
    () => ["All", ...Array.from(new Set(gowns.map((g) => g.length)))],
    []
  );

  const filtered = useMemo(() => {
    const normalizedQuery = searchTerm.trim().toLowerCase();

    const byFilter = gowns.filter((gown) => {
      if (collectionFilter !== "All" && gown.collection !== collectionFilter) {
        return false;
      }
      if (silhouetteFilter !== "All" && gown.silhouette !== silhouetteFilter) {
        return false;
      }
      if (lengthFilter !== "All" && gown.length !== lengthFilter) {
        return false;
      }
      if (onlyNew && !gown.isNew) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }

      const haystack = [
        gown.name,
        gown.collection,
        gown.palette,
        gown.silhouette,
        ...gown.features,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });

    const sorted = byFilter.slice().sort((a, b) => {
      if (sort === "featured") {
        if (a.isNew && !b.isNew) return -1;
        if (!a.isNew && b.isNew) return 1;
        return a.name.localeCompare(b.name);
      }

      if (sort === "name") {
        return a.name.localeCompare(b.name);
      }

      const aPrice = parsePrice(a.priceDetails.rental);
      const bPrice = parsePrice(b.priceDetails.rental);

      if (Number.isNaN(aPrice) || Number.isNaN(bPrice)) {
        return a.name.localeCompare(b.name);
      }

      if (sort === "rental-low-high") {
        return aPrice - bPrice;
      }

      return bPrice - aPrice;
    });

    return sorted;
  }, [collectionFilter, silhouetteFilter, lengthFilter, onlyNew, searchTerm, sort]);

  return (
    <main className="bg-[#f8f4ef] min-h-screen pb-24">
      <section className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 lg:pt-32">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.35em] text-gray-500">
            Gown Collection
          </p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-semibold text-gray-900">
            Couture-driven gowns across every signature collection.
          </h1>
          <p className="mt-6 text-base sm:text-lg text-gray-600 leading-relaxed">
            Explore the full Mystical Wardrobes archive—rental couture, bespoke-to-own,
            and one-of-a-kind statement pieces. Filter by silhouette, length, or color
            story and reserve fittings directly from this gallery.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[260px_1fr]">
          <aside className="space-y-10">
            <div className="bg-white/70 rounded-3xl border border-gray-200 p-6 shadow-sm">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-600">
                Collections
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {collections.map((collection) => {
                  const isActive = collectionFilter === collection;
                  return (
                    <button
                      key={collection}
                      type="button"
                      onClick={() => setCollectionFilter(collection)}
                      className={`rounded-full border px-4 py-1.5 text-sm transition ${
                        isActive
                          ? "border-gray-900 bg-gray-900 text-white"
                          : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                      }`}
                    >
                      {collection}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-white/70 rounded-3xl border border-gray-200 p-6 shadow-sm space-y-6">
              <div>
                <label className="block text-sm font-semibold uppercase tracking-wide text-gray-600">
                  Search
                </label>
                <input
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  type="search"
                  placeholder={'Try "ball gown" or "pearl"'}
                  className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-gray-400 focus:ring-2 focus:ring-gray-200/80"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold uppercase tracking-wide text-gray-600">
                  Silhouette
                </label>
                <select
                  value={silhouetteFilter}
                  onChange={(event) => setSilhouetteFilter(event.target.value)}
                  className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-gray-400 focus:ring-2 focus:ring-gray-200/80"
                >
                  {silhouettes.map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold uppercase tracking-wide text-gray-600">
                  Length
                </label>
                <select
                  value={lengthFilter}
                  onChange={(event) => setLengthFilter(event.target.value)}
                  className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-gray-400 focus:ring-2 focus:ring-gray-200/80"
                >
                  {lengths.map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
              </div>

              <label className="flex items-center gap-3 text-sm font-medium text-gray-700">
                <input
                  checked={onlyNew}
                  onChange={(event) => setOnlyNew(event.target.checked)}
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300 text-gray-900 focus:ring-gray-400"
                />
                Show only new arrivals
              </label>
            </div>
          </aside>

          <section>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-gray-600">
                Showing <span className="font-semibold text-gray-900">{filtered.length}</span> gown
                {filtered.length === 1 ? "" : "s"}
              </p>
              <div className="flex items-center gap-3">
                <label className="text-sm font-medium text-gray-700" htmlFor="sort">
                  Sort by
                </label>
                <select
                  id="sort"
                  value={sort}
                  onChange={(event) => setSort(event.target.value as SortOption)}
                  className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm outline-none transition focus:border-gray-400 focus:ring-2 focus:ring-gray-200/80"
                >
                  {Object.entries(sortLabels).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-8 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((gown) => (
                <article
                  key={gown.id}
                  className="group overflow-hidden rounded-3xl border border-white/60 bg-white/80 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative w-full overflow-hidden bg-gray-100 aspect-[3/4]">
                    <Image
                      src={gown.imageUrl}
                      alt={gown.name}
                      fill
                      sizes="(min-width: 1280px) 24vw, (min-width: 640px) 45vw, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                      priority={gown.isNew}
                    />
                    {gown.isNew && (
                      <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gray-900 shadow-md">
                        New Arrival
                      </span>
                    )}
                  </div>
                  <div className="p-6 space-y-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-gray-500">
                        {gown.collection}
                      </p>
                      <h3 className="mt-2 text-xl font-semibold text-gray-900">
                        {gown.name}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {gown.palette}
                    </p>
                    <div className="flex flex-wrap gap-2 text-xs text-gray-600">
                      <span className="rounded-full bg-gray-100 px-3 py-1 font-medium text-gray-700">
                        {gown.silhouette}
                      </span>
                      <span className="rounded-full bg-gray-100 px-3 py-1 font-medium text-gray-700">
                        {gown.length} Length
                      </span>
                    </div>
                    <ul className="space-y-2 text-sm text-gray-600">
                      {gown.features.map((feature) => (
                        <li key={feature} className="flex gap-2">
                          <span aria-hidden className="mt-1 h-1.5 w-1.5 rounded-full bg-gray-400" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                      {gown.priceDetails.rental && (
                        <div>
                          <p className="text-xs uppercase tracking-wider text-gray-500">
                            Rental Rate
                          </p>
                          <p className="font-semibold text-gray-900">
                            {gown.priceDetails.rental}
                          </p>
                        </div>
                      )}
                      {gown.priceDetails.bespoke && (
                        <div>
                          <p className="text-xs uppercase tracking-wider text-gray-500">
                            Bespoke Creation
                          </p>
                          <p className="font-semibold text-gray-900">
                            {gown.priceDetails.bespoke}
                          </p>
                        </div>
                      )}
                    </div>
                    <div className="pt-2">
                      <Link
                        href={`/book?gown=${gown.id}`}
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-5 py-2 text-sm font-medium text-gray-900 transition hover:border-gray-900 hover:bg-gray-900 hover:text-white"
                      >
                        Reserve a fitting
                        <svg
                          className="h-4 w-4"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          aria-hidden
                        >
                          <path
                            d="M5 12h14M13 5l7 7-7 7"
                            stroke="currentColor"
                            strokeWidth={1.8}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}

              {filtered.length === 0 && (
                <div className="col-span-full rounded-3xl border border-dashed border-gray-300 bg-white/60 p-12 text-center">
                  <p className="text-lg font-medium text-gray-800">
                    No gowns match your filters yet.
                  </p>
                  <p className="mt-2 text-sm text-gray-600">
                    Adjust your selections or reach out to our stylist team for a curated
                    recommendation.
                  </p>
                  <Link
                    href="/book"
                    className="mt-6 inline-flex items-center justify-center rounded-full bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-95"
                  >
                    Talk to a stylist
                  </Link>
                </div>
              )}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
