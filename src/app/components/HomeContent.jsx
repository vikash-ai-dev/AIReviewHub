"use client";

import { useState } from "react";
import Navbar from "./Navbar";
import ToolCard from "./ToolCard";
import tools from "../data/tools";

export default function HomeContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPricing, setSelectedPricing] = useState("All");
  const [sortBy, setSortBy] = useState("rating");

  // Auto-generate categories from data/tools.js
  const categories = ["All", ...new Set(tools.map((tool) => tool.category))];
  const pricingOptions = ["All", "Free + Paid", "Paid"];

  // Live filtering + sorting (no separate filteredTools state needed)
  const filteredTools = tools
    .filter((tool) => {
      const matchesCategory =
        selectedCategory === "All" ||
        tool.category.toLowerCase() === selectedCategory.toLowerCase();

      const matchesPricing =
        selectedPricing === "All" || tool.pricing === selectedPricing;

      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        query === "" ||
        tool.name.toLowerCase().includes(query) ||
        tool.description.toLowerCase().includes(query) ||
        tool.bestFor.toLowerCase().includes(query) ||
        tool.category.toLowerCase().includes(query);

      return matchesCategory && matchesPricing && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "name") return a.name.localeCompare(b.name);
      return 0;
    });

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCategory !== "All" ||
    selectedPricing !== "All" ||
    sortBy !== "rating";

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedPricing("All");
    setSortBy("rating");
  };

  return (
    <main className="min-h-screen bg-[#0B0B0F] pb-20 text-white">
      <Navbar />

      {/* Hero + Search */}
      <section className="mx-auto flex max-w-6xl flex-col items-center px-6 pt-16 text-center">
        <h1 className="max-w-4xl text-5xl font-bold tracking-tight sm:text-6xl">
          Discover AI Tools That Actually Help
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
          Find the right AI tool for your needs with honest reviews, scores,
          and practical guides.
        </p>

        {/* Live Search Bar */}
        <div className="relative mt-10 w-full max-w-2xl">
          <input
            type="text"
            placeholder="Search by tool name, category, or use case (e.g. coding, video, writing)..."
            className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-5 py-4 pr-20 text-white outline-none placeholder:text-zinc-500 focus:border-violet-500"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-sm text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
            >
              Clear
            </button>
          )}
        </div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {categories.map((category) => {
            const count =
              category === "All"
                ? tools.length
                : tools.filter((t) => t.category === category).length;

            const isActive = selectedCategory === category;

            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${isActive
                  ? "border-violet-500 bg-violet-600 text-white"
                  : "border-zinc-800 bg-zinc-900 text-zinc-400 hover:border-zinc-700 hover:text-white"
                  }`}
              >
                {category}
                <span
                  className={`ml-2 text-xs ${isActive ? "text-violet-200" : "text-zinc-500"
                    }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Toolbar: Result Count + Pricing Filter + Sort */}
        <div className="mt-10 flex w-full flex-col items-start justify-between gap-4 border-b border-zinc-800 pb-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold">
              {selectedCategory === "All" ? "All AI Tools" : selectedCategory}
            </h2>
            <span className="rounded-full bg-zinc-900 px-3 py-1 text-xs font-medium text-zinc-400">
              Showing {filteredTools.length} of {tools.length}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Pricing Filter */}
            <select
              value={selectedPricing}
              onChange={(e) => setSelectedPricing(e.target.value)}
              className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-zinc-300 outline-none focus:border-violet-500"
            >
              {pricingOptions.map((option) => (
                <option key={option} value={option}>
                  {option === "All" ? "All Pricing" : option}
                </option>
              ))}
            </select>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-zinc-300 outline-none focus:border-violet-500"
            >
              <option value="rating">Sort: Highest Rated</option>
              <option value="name">Sort: A to Z</option>
            </select>

            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="text-sm font-medium text-violet-400 transition hover:text-violet-300"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Tools Grid */}
        <div className="mt-8 grid w-full gap-6 text-left md:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}

          {filteredTools.length === 0 && (
            <div className="col-span-full rounded-xl border border-zinc-800 bg-zinc-900/50 py-12 text-center">
              <p className="text-zinc-400">
                No AI tools match your current search or filters.
              </p>
              <button
                onClick={resetFilters}
                className="mt-4 rounded-lg bg-violet-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-violet-500"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}