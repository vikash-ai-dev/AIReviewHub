"use client"

import Navbar from "./Navbar";
import { Search } from "lucide-react";
import GuideCard from "./GuideCard";
import { useState } from "react";
import guides from "../data/guides";

const GuidesContent = () => {
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All Guides");

    const categories = ["All Guides", ...new Set(guides.map((item) => item.category))];

    const handleButton = (category) => {
        setSelectedCategory(category);
    };

    const searchTerm = search.trim().toLowerCase();

    const filteredGuides = guides.filter((item) => {
        const matchesCategory =
            selectedCategory === "All Guides" || item.category === selectedCategory;

        const matchesSearch =
            searchTerm === "" ||
            item.category.toLowerCase().includes(searchTerm) ||
            item.title.toLowerCase().includes(searchTerm) ||
            item.description.toLowerCase().includes(searchTerm);

        return matchesCategory && matchesSearch;
    });

    return (
        <main className="min-h-screen bg-[#0B0B0F] pb-10 text-white">

            <Navbar />

            <div className="mx-auto max-w-6xl px-5 mt-5">

                <section className="flex flex-col gap-4 items-center">

                    <h6 className="text-violet-400">
                        <span className="bg-zinc-800 rounded-2xl py-1.5 px-2 text-sm tracking-tight ">LEARN & EXPLORE</span>
                    </h6>

                    <h1 className="text-3xl font-semibold ">Learn to Use AI Better.</h1>

                    <h1 className="text-3xl text-violet-400 font-semibold ">Make Smarter Choices</h1>

                    <p className="max-w-xl text-base text-center text-zinc-400 ">Practical tutorials, helpful guides, and honest AI tool comparisons to help you get more from AI.</p>

                    <div className="relative w-full max-w-xl md:p-0 pr-5">

                        <Search className="absolute left-7 md:left-4 top-1/2 -translate-y-1/2 text-zinc-400" />

                        <input
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full border border-zinc-800 bg-zinc-900 rounded-xl pl-12 py-4 mx-5 md:mx-0 text-white outline-none placeholder:text-zinc-400 placeholder:text-sm focus:border-violet-500"
                            type="text"
                            placeholder="Search guides, tutorials, comparisons..."
                        />

                    </div>

                </section>

                <section className="mt-12 md:p-5 lg:p-0 flex flex-col gap-5">

                    <h2 className="text-2xl font-semibold text-white">Explore All Guides</h2>

                    <p className="text-zinc-400 max-w-xl text-base">Find practical tutorials, useful AI workflows, and detailed comparisons to help you get the most out of AI.</p>

                    <div className="flex flex-wrap gap-4">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => handleButton(category)}
                                className={`border border-zinc-800 rounded-xl py-2 px-3 ${
                                    selectedCategory === category
                                        ? "bg-violet-500 text-white"
                                        : "bg-zinc-900 hover:bg-violet-500"
                                } font-semibold transition-colors duration-200`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    <GuideCard guides={filteredGuides} />

                </section>

            </div>

        </main>
    );
}

export default GuidesContent;