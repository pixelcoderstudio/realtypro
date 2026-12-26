import { Container, Breadcrumbs, Eyebrow, ParallaxImg } from "./UI";

export default function PageHero({ items = [], eyebrow, title, body, image, imageAlt = "", children, tone = "soft", meta }) {
  return (
    <section className={`relative overflow-hidden ${tone === "navy" ? "band-navy grain" : "surface-soft border-b border-[var(--line)]"}`}>
      <Container>
        <div className="grid grid-cols-12 items-center gap-x-10 gap-y-10 py-14 lg:py-20">
          <div className="col-span-12 lg:col-span-6">
            {items.length > 0 && (
              <div className="mb-6">
                <Breadcrumbs items={items} />
              </div>
            )}
            {eyebrow && <Eyebrow tone={tone === "navy" ? "light" : "gold"}>{eyebrow}</Eyebrow>}
            <h1 className={`display mt-5 text-[clamp(2.6rem,6.2vw,4.9rem)] leading-[1.01] ${tone === "navy" ? "text-white" : ""}`}>
              {title}
            </h1>
            {body && (
              <p className={`mt-6 max-w-xl text-[1.02rem] leading-[1.8] ${tone === "navy" ? "text-white/75" : "muted"}`}>{body}</p>
            )}
            {meta && <div className="mt-8">{meta}</div>}
          </div>

          <div className="col-span-12 lg:col-span-6">
            <ParallaxImg src={image} alt={imageAlt} className="aspect-[16/11] w-full" />
          </div>
        </div>

        {children && <div className="relative z-10 pb-14 lg:-mt-8 lg:pb-20">{children}</div>}
      </Container>
    </section>
  );
}
