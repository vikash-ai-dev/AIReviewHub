"use client";

import Navbar from "../components/Navbar";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import tools from "../data/tools";
import ToolCard from "../components/ToolCard";

function ToolsContent() {
  const searchParams = useSearchParams();
  const categoryUrl = searchParams.get("category") || "";

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(categoryUrl);

  // Sync state if URL ?category=... changes while already on /tools
  useEffect(() => {
    setSelectedCategory(categoryUrl);
  }, [categoryUrl]);

  // Automatically includes all categories from data/tools.js (including "Research")
  const categories = [...new Set(tools.map((tool) => tool.category))];

  const filteredTools = tools.filter((tool) => {
    const matchesCategory =
      selectedCategory === "" ||
      tool.category.toLowerCase() === selectedCategory.toLowerCase();

    const query = search.trim().toLowerCase();
    const matchesSearch =
      query === "" ||
      tool.name.toLowerCase().includes(query) ||
      tool.description.toLowerCase().includes(query) ||
      tool.bestFor.toLowerCase().includes(query) ||
      tool.category.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  let emptyMessage = "No tools found.";

  if (search.trim() !== "" && selectedCategory !== "") {
    emptyMessage = `No results for "${search.trim()}" in ${selectedCategory}.`;
  } else if (search.trim() !== "") {
    emptyMessage = `No results for "${search.trim()}".`;
  } else if (selectedCategory !== "") {
    emptyMessage = `No tools found in ${selectedCategory}.`;
  }

  return (
    <main className="min-h-screen bg-[#0B0B0F] pb-12 text-white">
      <Navbar />
      <section className="mx-auto max-w-6xl px-5 md:px-10 lg:px-10">
        <h1 className="mt-6 text-5xl font-bold tracking-tight sm:text-6xl text-center md:text-left lg:ml-0">
          AI Tools
        </h1>

        <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-400 text-center md:text-left  lg:ml-0">
          Discover AI tools that can help you work, learn, create, and grow.
        </p>

        <div className="mt-8 flex w-full max-w-2xl flex-col gap-3 sm:flex-row">
          <input
            className="flex-1 rounded-xl border border-zinc-800 bg-zinc-900 px-5 py-4 text-white outline-none placeholder:text-zinc-500 focus:border-violet-500"
            type="text"
            placeholder="Search for an AI tool"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {search.trim() !== "" && (
            <button
              onClick={() => setSearch("")}
              className="rounded-xl bg-violet-600 px-7 py-4 font-semibold transition hover:bg-violet-500"
            >
              Clear
            </button>
          )}
        </div>

        <section className="mt-16">
          <h2 className="text-2xl font-bold">Explore by Category</h2>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => setSelectedCategory("")}
              className={`rounded-full border px-5 py-3 text-sm font-medium transition ${
                selectedCategory === ""
                  ? "border-violet-500 bg-violet-600 text-white"
                  : "border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-violet-500 hover:text-white"
              }`}
            >
              All
            </button>

            {categories.map((category) => {
              const isActive =
                selectedCategory.toLowerCase() === category.toLowerCase();

              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full border px-5 py-3 text-sm font-medium transition ${
                    isActive
                      ? "border-violet-500 bg-violet-600 text-white"
                      : "border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-violet-500 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-bold">Featured AI Tools</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
            {filteredTools.length === 0 && (
              <p className="col-span-full text-zinc-400">{emptyMessage}</p>
            )}
          </div>
        </section>
      </section>
    </main>
  );
}

export default function ToolsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0B0B0F] text-white" />
      }
    >
      <ToolsContent />
    </Suspense>
  );
}