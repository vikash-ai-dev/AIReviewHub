import Navbar from "../components/Navbar";
import Link from "next/link";
import categories from "../data/categories";
import tools from "../data/tools";

export const metadata = {
  title: "AI Tool Categories",
  description:
    "Explore AI tools by category, including productivity, coding, image generation, video, audio, writing, and research tools.",

  alternates: {
    canonical: "/categories",
  },
  openGraph: {
    title: "Explore AI Tool Categories",
    description:
      "Explore AI tools by category, including productivity, coding, image generation, video, audio, writing, and research tools.",
    url: "/categories",
    images: ["/og-image.png"],
  },
};

const Categories = () => {
  return (
    <main className="min-h-screen bg-[#0B0B0F] pb-7 text-white">
      <Navbar />

      <section className="mx-5 max-w-6xl pt-10 md:mx-14">
        <h1 className="text-3xl font-bold tracking-tight text-white text-center md:text-left">
          Explore AI Tool Categories
        </h1>

        <p className="mt-2 text-base leading-7 text-zinc-400 text-center md:text-left">
          Browse AI tools by category to find the right fit for your workflow.
        </p>
      </section>

      <div className="mx-5 mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 md:mx-14 xl:grid-cols-3">
        {categories.map((category) => {
          const Icon = category.icon;
          const toolCount = tools.filter(
            (tool) => tool.category === category.name
          ).length;

          return (
            <div
              key={category.name}
              className="w-full rounded-xl border border-zinc-800 bg-[#15151C] p-6 transition hover:border-violet-500"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-violet-500/10 p-3 text-violet-400">
                    <Icon size={24} />
                  </div>

                  <h2 className="text-xl font-semibold">{category.name}</h2>
                </div>

                <span className="rounded-full bg-zinc-800 px-2.5 py-1 text-xs font-medium text-zinc-400">
                  {toolCount} {toolCount === 1 ? "tool" : "tools"}
                </span>
              </div>

              <p className="text-sm leading-6 text-zinc-400">
                {category.description}
              </p>

              <div className="mt-5">
                <Link
                  className="cursor-pointer font-medium text-violet-400 transition-colors duration-200 hover:text-violet-300"
                  href={`/tools?category=${encodeURIComponent(category.name)}`}
                >
                  Explore tools →
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
};

export default Categories;