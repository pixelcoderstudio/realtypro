import { useEffect, useMemo, useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowUpRight, Search, Clock, CalendarDays, Share2, ArrowLeft } from "lucide-react";
import { SocialIcon } from "../components/Logo";
import { Container, Section, SectionTitle, Eyebrow, Breadcrumbs, Badge, Img, Reveal, Pagination, EmptyState, Monogram } from "../components/UI";
import { BlogCard } from "../components/Cards";
import { articles, ARTICLE_CATEGORIES, getArticle } from "../data/articles";
import { fmtDate, readingTime } from "../utils/format";
import { useApp } from "../context/AppContext";

/* ================================================================ LIST */
export function BlogList() {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);
  const perPage = 6;

  const featured = articles[0];

  const results = useMemo(() => {
    return articles
      .filter((a) => a.id !== featured.id)
      .filter((a) => (category === "All" ? true : a.category === category))
      .filter((a) => `${a.title} ${a.excerpt} ${a.author} ${a.category}`.toLowerCase().includes(q.toLowerCase()));
  }, [q, category, featured.id]);

  useEffect(() => setPage(1), [q, category]);

  const pages = Math.max(1, Math.ceil(results.length / perPage));
  const current = results.slice((page - 1) * perPage, page * perPage);

  return (
    <>
      <section className="surface-soft border-b border-[var(--line)]">
        <Container>
          <div className="py-12 lg:py-16">
            <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Journal" }]} />
            <h1 className="display mt-5 text-[clamp(2.5rem,6vw,4.4rem)] leading-[1.02]">
              The Property <span className="display-italic gold">Journal</span>.
            </h1>
            <p className="muted mt-4 max-w-2xl text-[1rem] leading-relaxed">
              Buying guides, selling guides, interiors, market education and location notes — written by the advisors who
              work these markets every day.
            </p>
          </div>
        </Container>
      </section>

      <Section index="01" label="Featured">
        <BlogCard article={featured} featured />
      </Section>

      <Section index="02" label="All Articles" tone="soft">
        <div className="flex flex-col gap-5 border-b border-[var(--line)] pb-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {ARTICLE_CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={`t-caps-sm border px-4 py-2.5 transition-colors ${
                  category === c ? "border-[var(--gold)] bg-[var(--gold)] text-[#142b45]" : "hair hover:border-[var(--gold)]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="relative w-full max-w-sm">
            <Search size={15} className="muted pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              className="field pl-10"
              placeholder="Search the journal"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Search articles"
            />
          </div>
        </div>

        {current.length === 0 ? (
          <div className="mt-12">
            <EmptyState
              title="No articles match that search"
              body="Try another keyword or category — or browse the full archive of fifteen sample articles."
              action={
                <button
                  className="btn btn-navy"
                  onClick={() => {
                    setQ("");
                    setCategory("All");
                  }}
                >
                  Reset search
                </button>
              }
            />
          </div>
        ) : (
          <>
            <p className="t-caps-sm muted mt-8">
              Showing <span className="ink num">{current.length}</span> of{" "}
              <span className="ink num">{results.length}</span> articles
            </p>
            <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 xl:grid-cols-3">
              {current.map((a, i) => (
                <BlogCard key={a.id} article={a} index={i} />
              ))}
            </div>
            <Pagination page={page} pages={pages} onChange={setPage} />
          </>
        )}
      </Section>

      <Section index="03" label="Newsletter">
        <div className="panel border border-[var(--gold)] p-9 sm:p-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <Eyebrow>The monthly dispatch</Eyebrow>
              <SectionTitle className="mt-4">One email a month, worth reading.</SectionTitle>
              <p className="muted mt-5 text-[1rem] leading-relaxed">
                Market movements, three listings worth your attention and one long read. Never property alerts.
              </p>
            </div>
            <Link to="/#newsletter" className="btn btn-gold">
              Subscribe on the home page <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}

/* =============================================================== DETAIL */
export function BlogDetail() {
  const { slug } = useParams();
  const article = getArticle(slug);
  const { toast } = useApp();
  const [activeHeading, setActiveHeading] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [slug]);

  useEffect(() => {
    const onScroll = () => {
      const el = document.getElementById("article-body");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const done = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
      setProgress(total > 0 ? done / total : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [slug]);

  const related = useMemo(
    () => (article ? articles.filter((a) => a.id !== article.id).slice(0, 3) : []),
    [article]
  );

  if (!article) return <Navigate to="/blog" replace />;

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";
  const shareText = encodeURIComponent(article.title);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast("Article link copied to clipboard");
    } catch {
      toast("Could not copy the link", "error");
    }
  };

  return (
    <>
      <div
        className="fixed left-0 top-[76px] z-[80] h-[3px] bg-[var(--gold)] transition-[width] duration-150 ease-out"
        style={{ width: `${progress * 100}%` }}
        aria-hidden="true"
      />
      <section className="surface-soft border-b border-[var(--line)]">
        <Container>
          <div className="py-12 lg:py-16">
            <Breadcrumbs
              items={[{ label: "Home", to: "/" }, { label: "Journal", to: "/blog" }, { label: article.category }]}
            />
            <div className="mt-8 grid grid-cols-12 gap-x-12 gap-y-8">
              <div className="col-span-12 lg:col-span-8">
                <Badge tone="gold">{article.category}</Badge>
                <h1 className="display mt-6 text-[clamp(2.3rem,5.4vw,4.15rem)] leading-[1.04]">{article.title}</h1>
                <p className="muted mt-6 max-w-2xl text-[1.08rem] leading-[1.8]">{article.excerpt}</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <div className="flex items-center gap-3">
                    <Monogram name={article.author} size={46} />
                    <div>
                      <p className="text-[0.92rem] font-semibold">{article.author}</p>
                      <p className="t-caps-sm muted mt-0.5">RealtyPro Editorial</p>
                    </div>
                  </div>
                  <p className="t-caps-sm muted flex items-center gap-2">
                    <CalendarDays size={13} /> {fmtDate(article.date)}
                  </p>
                  <p className="t-caps-sm muted flex items-center gap-2">
                    <Clock size={13} /> {readingTime(article.words)}
                  </p>
                </div>
              </div>

              <div className="col-span-12 lg:col-span-4">
                <div className="panel hair-soft border p-7">
                  <Eyebrow>Share this article</Eyebrow>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <a
                      href={`https://twitter.com/intent/tweet?text=${shareText}&url=${encodeURIComponent(shareUrl)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="hair flex items-center gap-2 border px-4 py-2.5 text-[0.78rem] transition-colors hover:border-[var(--gold)]"
                    >
                      <SocialIcon name="x" size={14} /> X
                    </a>
                    <a
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="hair flex items-center gap-2 border px-4 py-2.5 text-[0.78rem] transition-colors hover:border-[var(--gold)]"
                    >
                      <SocialIcon name="linkedin" size={14} /> LinkedIn
                    </a>
                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="hair flex items-center gap-2 border px-4 py-2.5 text-[0.78rem] transition-colors hover:border-[var(--gold)]"
                    >
                      <SocialIcon name="facebook" size={14} /> Facebook
                    </a>
                    <button
                      onClick={copyLink}
                      className="hair flex items-center gap-2 border px-4 py-2.5 text-[0.78rem] transition-colors hover:border-[var(--gold)]"
                    >
                      <Share2 size={14} /> Copy link
                    </button>
                  </div>

                  <div className="rule-gold my-7" />
                  <Eyebrow>Contents</Eyebrow>
                  <ol className="mt-5 space-y-3">
                    {article.body.map((s, i) => (
                      <li key={s.heading} className="flex gap-3">
                        <span className="index-marker num mt-0.5">{String(i + 1).padStart(2, "0")}</span>
                        <Link
                          to={`#section-${i}`}
                          onClick={() => setActiveHeading(i)}
                          className={`text-[0.9rem] leading-snug transition-colors hover:text-[var(--gold-deep)] ${
                            activeHeading === i ? "text-[var(--gold-deep)]" : ""
                          }`}
                        >
                          {s.heading}
                        </Link>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <div className="grid grid-cols-12 gap-x-12 gap-y-12">
          <article id="article-body" className="col-span-12 lg:col-span-8">
            <Img src={article.image} alt={article.title} className="aspect-[16/9] w-full" priority />
            <p className="t-caps-sm muted mt-3">
              {article.title} — illustration for the RealtyPro Journal
            </p>

            <div className="mt-12">
              {article.body.map((section, i) => (
                <section key={section.heading} id={`section-${i}`} className="mb-12 scroll-mt-28">
                  <div className="flex items-baseline gap-4">
                    <span className="index-marker num">{String(i + 1).padStart(2, "0")}</span>
                    <h2 className="display text-[1.85rem] leading-tight sm:text-[2.25rem]">{section.heading}</h2>
                  </div>
                  <div className="mt-5 sm:pl-[3.25rem]">
                    {section.paragraphs.map((p) => (
                      <p key={p.slice(0, 24)} className="mb-5 text-[1.06rem] leading-[1.85]">
                        {p}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="panel hair-soft border p-8">
              <Eyebrow>Keep reading</Eyebrow>
              <p className="muted mt-4 text-[0.98rem] leading-relaxed">
                This article is demonstration content written for the RealtyPro template. Replace it with your own
                editorial in <span className="ink">src/data/articles.js</span>.
              </p>
              <Link to="/blog" className="btn btn-ghost mt-6">
                <ArrowLeft size={14} /> Back to the journal
              </Link>
            </div>
          </article>

          <aside className="col-span-12 lg:col-span-4">
            <div className="sticky top-[104px] space-y-8">
              <div className="panel border border-[var(--gold)] p-7">
                <Eyebrow>About the author</Eyebrow>
                <div className="mt-5 flex items-center gap-4">
                  <Monogram name={article.author} size={58} />
                  <div>
                    <p className="display text-[1.25rem] leading-tight">{article.author}</p>
                    <p className="t-caps-sm muted mt-1">RealtyPro Editorial</p>
                  </div>
                </div>
                <p className="muted mt-5 text-[0.9rem] leading-relaxed">
                  Part of the RealtyPro research and editorial desk, writing on market structure, negotiation and the
                  craft of presenting property well.
                </p>
                <Link to="/agents" className="btn btn-ghost btn-block mt-6">
                  Meet the team <ArrowUpRight size={14} />
                </Link>
              </div>

              <div className="panel hair-soft border p-7">
                <Eyebrow>Related articles</Eyebrow>
                <ul className="mt-6 space-y-6">
                  {related.map((a) => (
                    <li key={a.id} className="flex gap-4">
                      <Link to={`/blog/${a.slug}`} className="h-[72px] w-[92px] shrink-0 overflow-hidden">
                        <Img src={a.image} alt={a.title} className="h-full w-full" />
                      </Link>
                      <div>
                        <p className="t-caps-sm muted">{a.category}</p>
                        <Link to={`/blog/${a.slug}`} className="sweeplink display mt-1.5 block text-[1.02rem] leading-snug">
                          {a.title}
                        </Link>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="panel hair-soft border p-7">
                <Eyebrow>Looking for a home?</Eyebrow>
                <p className="muted mt-4 text-[0.92rem] leading-relaxed">
                  Browse the catalogue, save a shortlist and compare up to four properties side by side.
                </p>
                <Link to="/properties" className="btn btn-navy btn-block mt-5">
                  Browse properties <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      <Section index="02" label="Related Reading" tone="soft">
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 xl:grid-cols-3">
          {related.map((a, i) => (
            <BlogCard key={a.id} article={a} index={i} />
          ))}
        </div>
      </Section>
    </>
  );
}
