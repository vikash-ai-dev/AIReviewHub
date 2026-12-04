import { notFound } from "next/navigation";
import Link from "next/link";
import tools from "../../data/tools";
import Navbar from "../../components/Navbar";


export async function generateMetadata({ params }) {
  const { slug } = await params;

  const tool = tools.find((item) => item.slug === slug);

  if (!tool) {
    return {
      title: "Tool Not Found",
      description: "The requested AI tool could not be found.",
    };
  }

  return {
    title: `${tool.name} Review and Features`,

    description: `Discover ${tool.name}'s features, pricing, advantages, disadvantages, and our detailed review.`,

    alternates: {
      canonical: `/tools/${tool.slug}`,
    },

    openGraph: {
      title: tool.name,
      description: tool.description,
      url: `/tools/${tool.slug}`,
      images: ["/og-image.png"],
    },
  };
}


export default async function ToolDetails({ params }) {
  const { slug } = await params;

  const tool = tools.find((tool) => tool.slug === slug);

  if (!tool) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#0B0B0F]  pb-10 text-white">
      <Navbar />

      <Link href="/tools" className="text-sm font-bold  inline-block mb-3 text-zinc-400 transition hover:text-violet-400 px-4">
        ← Back to AI Tools
      </Link>
      <div className="mx-auto max-w-4xl md:p-0 px-5 ">

        {/* <Link href="/" className="text-sm font-semibold uppercase tracking-widest text-violet-500 self-start">
          AIReviewHub
        </Link> */}

        <h1 className="mt-6 text-5xl font-bold tracking-tight">
          {tool.name}
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
          {tool.description}
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">

          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
            <p className="text-sm text-zinc-500">Category</p>
            <p className="mt-2 font-semibold">{tool.category}</p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
            <p className="text-sm text-zinc-500">Pricing</p>
            <p className="mt-2 font-semibold">{tool.pricing}</p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
            <p className="text-sm text-zinc-500">Rating</p>
            <p className="mt-2 font-semibold">{tool.rating}/5</p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
            <p className="text-sm text-zinc-500">Best For</p>
            <p className="mt-2 font-semibold">{tool.bestFor}</p>
          </div>

        </div>

        {tool.scores && (
          <div className="mt-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-bold">
                Rating Breakdown
              </h2>

              <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-sm text-violet-400">
                {tool.reviewType}
              </span>
            </div>

            <div className="mt-5 space-y-5 rounded-xl border border-zinc-800 bg-zinc-900 p-5">
              {[
                {
                  label: "Overall Capabilities",
                  score: tool.scores.capabilities,
                },
                {
                  label: "Ease of Use",
                  score: tool.scores.easeOfUse,
                },
                {
                  label: "Output Quality",
                  score: tool.scores.outputQuality,
                },
                {
                  label: "Value for Money",
                  score: tool.scores.valueForMoney,
                },
                {
                  label: "Reliability",
                  score: tool.scores.reliability,
                },
              ].map((item) => (
                <div key={item.label}>
                  <div className="mb-2 flex justify-between gap-3 text-sm">
                    <span className="text-zinc-300">
                      {item.label}
                    </span>
                    <span className="font-semibold text-white">
                      {item.score}/5
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
                    <div
                      className="h-full rounded-full bg-violet-500"
                      style={{
                        width: `${(item.score / 5) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}


        {tool.features && (
          <div className="mt-10">
            <h2 className="text-2xl font-bold">Features</h2>
            <ul className="mt-4 space-y-2 text-zinc-400">
              {tool.features.map((features) => (
                <li key={features} className="flex items-start gap-2">
                  <span className="text-violet-500">•</span>
                  {features}
                </li>
              ))}
            </ul>
          </div>

        )}


        {tool.pros && tool.cons && (
          <div className="mt-10  grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
              <h3 className="font-semibold text-emerald-400">Pros</h3>
              <ul className="mt-3 space-y-2 text-zinc-400">
                {tool.pros.map((pro) => (
                  <li key={pro} className="flex items-start gap-2">
                    <span className="text-emerald-400">+</span>
                    {pro}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
              <h3 className="font-semibold text-red-400">Cons</h3>
              <ul className="mt-3 space-y-2 text-zinc-400">
                {tool.cons.map((con) => (
                  <li key={con} className="flex items-start gap-2">
                    <span className="text-red-400">−</span>
                    {con}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {tool.experience && (
          <section className="mt-10">
            <h2 className="text-2xl font-bold">
              Our Experience
            </h2>

            <ul className="mt-5 space-y-3">
              {tool.experience.map((item, index) => (
                <li
                  key={index}
                  className="flex gap-3 rounded-xl border border-zinc-800 bg-zinc-900 p-4 text-zinc-300"
                >
                  <span className="mt-1 text-violet-400">•</span>
                  <p className="leading-relaxed">{item}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {tool.editorialInsights && (
          <section className="mt-10">
            <h2 className="text-2xl font-bold">
              Editorial Insights
            </h2>

            <ul className="mt-5 space-y-3">
              {tool.editorialInsights.map((insight, index) => (
                <li
                  key={index}
                  className="flex gap-3 rounded-xl border border-zinc-800 bg-zinc-900 p-4 text-zinc-300"
                >
                  <span className="mt-1 text-violet-400">•</span>
                  <p className="leading-relaxed">{insight}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {tool.review && (
          <div className="mt-10">
            <h2 className="text-2xl font-bold">AIReviewHub Review</h2>
            <p className="mt-4 max-w-2xl leading-7 text-zinc-400">
              {tool.review}
            </p>
          </div>
        )}

        <a href={tool.website}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-block rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-500">
          Visit Tool
        </a>

      </div>

    </main>
  );
}


