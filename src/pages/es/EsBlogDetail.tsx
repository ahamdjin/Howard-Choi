import { DeskIllustration } from "@/components/editorial/DeskIllustration";
import { PageReadingNote } from "@/components/editorial/PageReadingNote";
import readingNotes from "../../../content/learning/page-reading-notes/articles-es.json";
import { ArticleOpeningLink } from "@/components/blog/ArticleOpeningLink";
import { ArticleParagraph } from "@/components/blog/ArticleParagraph";
import { ArticleAuthorBio } from "@/components/blog/ArticleAuthor";
import { ARTICLE_READING_LAYOUT, ArticleHero, ArticleReadingSidebar } from "@/components/blog/ArticleReadingLayout";
import { responsiveImageProps } from "@/lib/responsive-images";
import { m as motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef } from "react";
import { Link, useParams } from "@/lib/router-compat";
import PageBreadcrumb from "@/components/PageBreadcrumb";
import SpanishNavigation from "@/components/SpanishNavigation";
import SpanishFooter from "@/components/SpanishFooter";
import { esBlogPosts, getSpanishBlogBySlug } from "@/data/esBlogs";

type ArticleSupport = {
  relatedHref: string;
  relatedLabel: string;
  relatedBody: string;
  sources: Array<{ label: string; href: string }>;
};

const articleSupport: Record<string, ArticleSupport> = {
  "what-to-do-after-a-car-accident-in-california": {
    relatedHref: "/es/practice-areas/car-accidents",
    relatedLabel: "Accidentes de auto en Buena Park",
    relatedBody: "Revise la evidencia, seguro, daños, plazos y preguntas comunes que pueden importar en un reclamo por accidente de auto en California.",
    sources: [
      { label: "California DMV · Report of Traffic Accident (SR-1)", href: "https://www.dmv.ca.gov/portal/dmv-virtual-office/accident-reporting/" },
      { label: "California Courts · Personal injury lawsuits", href: "https://selfhelp.courts.ca.gov/civil-lawsuit/personal-injury" },
    ],
  },
  "california-comparative-fault-personal-injury": {
    relatedHref: "/es/practice-areas/car-accidents",
    relatedLabel: "Accidentes de auto y responsabilidad disputada",
    relatedBody: "Vea cómo la evidencia de culpa, seguro, pérdidas médicas y culpa comparativa encajan dentro de un reclamo por accidente.",
    sources: [
      { label: "Judicial Council of California · Civil jury instructions", href: "https://courts.ca.gov/partners/california-jury-instructions/civil-jury-instructions-resource-center/civil-jury-instructions" },
      { label: "California Courts · Personal injury lawsuits", href: "https://selfhelp.courts.ca.gov/civil-lawsuit/personal-injury" },
    ],
  },
  "california-personal-injury-deadlines": {
    relatedHref: "/es/practice-areas",
    relatedLabel: "Áreas de lesiones personales",
    relatedBody: "Los distintos accidentes plantean diferentes cuestiones de evidencia y seguro. Empiece con la guía que corresponda al tipo de reclamo.",
    sources: [
      { label: "California Courts · Statutes of limitations", href: "https://selfhelp.courts.ca.gov/civil-lawsuit/statute-limitations" },
      { label: "California Courts · Personal injury lawsuits", href: "https://selfhelp.courts.ca.gov/civil-lawsuit/personal-injury" },
    ],
  },
  "how-much-is-my-personal-injury-case-worth-california": {
    relatedHref: "/es/case-value-calculator",
    relatedLabel: "Calculadora de valor del caso de California",
    relatedBody: "Use el estimador educativo para ver cómo gastos médicos, pérdida salarial, tratamiento, pérdidas futuras, gravedad y culpa comparativa pueden cambiar un rango aproximado.",
    sources: [
      { label: "Judicial Council of California · Civil jury instructions", href: "https://courts.ca.gov/partners/california-jury-instructions/civil-jury-instructions-resource-center/civil-jury-instructions" },
      { label: "California Courts · Personal injury lawsuits", href: "https://selfhelp.courts.ca.gov/civil-lawsuit/personal-injury" },
    ],
  },
  "truck-accident-evidence-eld-records-california": {
    relatedHref: "/es/practice-areas/truck-accidents",
    relatedLabel: "Accidentes de camión en Buena Park",
    relatedBody: "Vea cómo registros del conductor comercial, responsabilidad de la empresa, seguro, lesiones graves y preservación de evidencia encajan en un reclamo de camión.",
    sources: [
      { label: "FMCSA · Electronic logging device fact sheet", href: "https://www.fmcsa.dot.gov/hours-service/elds/eld-fact-sheet-english-version" },
      { label: "California Courts · Personal injury lawsuits", href: "https://selfhelp.courts.ca.gov/civil-lawsuit/personal-injury" },
    ],
  },
  "uber-lyft-accident-insurance-california": {
    relatedHref: "/es/practice-areas/rideshare-accidents",
    relatedLabel: "Accidentes de Uber y Lyft en Buena Park",
    relatedBody: "Vea por qué el estado de la aplicación, registros del viaje, capas de seguro y evidencia ordinaria del choque importan en un reclamo de rideshare.",
    sources: [
      { label: "California Public Utilities Commission · TNC insurance requirements", href: "https://www.cpuc.ca.gov/regulatory-services/licensing/transportation-licensing-and-analysis-branch/transportation-network-companies/tnc-insurance-requirements" },
      { label: "California Courts · Personal injury lawsuits", href: "https://selfhelp.courts.ca.gov/civil-lawsuit/personal-injury" },
    ],
  },
};

const EsBlogDetail = () => {
  const { slug } = useParams();
  const post = slug ? getSpanishBlogBySlug(slug) : undefined;
  const articleRef = useRef<HTMLElement | null>(null);
  const { scrollY } = useScroll();
  const { scrollYProgress } = useScroll({ target: articleRef, offset: ["start start", "end end"] });
  const imageY = useTransform(scrollY, [0, 1000], [0, 130]);
  const imageScale = useTransform(scrollY, [0, 1000], [1, 1.025]);

  if (!post) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center"><div className="editorial-serif text-4xl">No encontramos esta guía.</div><Link to="/es/blogs" className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Volver a las guías</Link></div>
      </div>
    );
  }

  const rolloverGuide = getSpanishBlogBySlug("volcadura-suv-california");
  const related = esBlogPosts.find((item) => item.slug !== post.slug);
  const support = articleSupport[post.slug];

  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <SpanishNavigation />
      <motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-[120] h-[2px] origin-left bg-[#8b7864]" style={{ scaleX: scrollYProgress }} />

      <article ref={articleRef} className="relative">
        {ARTICLE_READING_LAYOUT ? <ArticleHero post={post} locale="es" /> : (
        <header className="sticky top-0 flex h-[66svh] min-h-[540px] items-end overflow-hidden bg-[#17130f] text-[#f3eee5]">
          <motion.img {...responsiveImageProps(post.image)} src={post.image} alt={post.alt} style={{ y: imageY, scale: imageScale }} fetchPriority="high" decoding="async" className="absolute inset-0 h-[118%] w-full object-cover" />
          <div className="absolute inset-0 bg-[#17130f]/64" /><div className="absolute inset-0 bg-gradient-to-t from-[#17130f]/88 via-[#17130f]/10 to-[#17130f]/18" /><div className="hero-bottom-readability" />
          <div className="site-shell relative z-10 pb-14 md:pb-16">
            <Link to="/es/blogs" className="mb-7 inline-flex items-center gap-2 text-[12px] text-[#f3eee5]/62 transition-colors hover:text-[#f3eee5]"><ArrowLeft className="h-3.5 w-3.5" /> Volver al diario</Link>
            <div className="max-w-[860px]">
              <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] text-[#f3eee5]/60"><span>{post.category}</span><span>·</span><span>{post.date}</span><span>·</span><span>{post.readingTime}</span></div>
              <PageBreadcrumb locale="es" title={post.title} /><h1 className="editorial-serif text-[clamp(2.85rem,4.8vw,5rem)] leading-[0.93] tracking-[-0.026em]">{post.title}</h1>
            </div>
          </div>
        </header>
        )}

        <div className="relative z-10 bg-background">
          <div className="site-shell py-14 md:py-18 lg:py-22">
            <div className={ARTICLE_READING_LAYOUT ? "article-reading-grid mx-auto grid gap-10" : "mx-auto grid max-w-[1080px] gap-10 lg:grid-cols-[210px_minmax(0,790px)] lg:gap-16 xl:gap-20"}>
              {ARTICLE_READING_LAYOUT ? <ArticleReadingSidebar post={post} locale="es" /> : (
              <aside className="hidden lg:block">
                <div className="sticky top-28 border-t border-foreground/14 pt-5">
                  <div className="text-[10px] uppercase tracking-[0.15em] text-foreground/38">Artículo</div>
                  <div className="mt-5 space-y-4 border-b border-foreground/10 pb-6 text-[12px] leading-5">
                    <div><div className="text-foreground/38">Tema</div><div className="mt-1 text-foreground/76">{post.category}</div></div>
                    <div><div className="text-foreground/38">Publicado</div><div className="mt-1 text-foreground/76">{post.date}</div></div>
                    <div><div className="text-foreground/38">Editor</div><div className="mt-1 text-foreground/76">Buena Park Injury Lawyer</div></div>
                    <div><div className="text-foreground/38">Tiempo de lectura</div><div className="mt-1 text-foreground/76">{post.readingTime}</div></div>
                  </div>
                  <div className="pt-6">
                    <div className="mb-4 text-[10px] uppercase tracking-[0.15em] text-foreground/38">En este artículo</div>
                    <nav className="space-y-3">{post.sections.map((section, index) => <a key={section.heading} href={`#article-section-${index + 1}`} className="group flex gap-3 text-[12px] leading-5 text-foreground/48 transition-colors hover:text-foreground"><span className="text-foreground/26">0{index + 1}</span><span>{section.heading}</span></a>)}</nav>
                  </div>
                </div>
              </aside>
              )}

              <div className="min-w-0">
                <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.68 }}>
                  <div className="mb-5 flex items-center gap-3 text-[11px] text-foreground/42 lg:hidden"><span>{post.category}</span><span>·</span><span>{post.readingTime}</span></div>
                  <p className="editorial-serif text-[clamp(1.62rem,2.2vw,2.18rem)] leading-[1.17] tracking-[-0.014em] text-foreground/94">{post.intro}</p>
                </motion.div>

                <ArticleOpeningLink slug={post.slug} locale="es" />

                {post.leadParagraphs?.map((paragraph) => <ArticleParagraph key={paragraph} text={paragraph} className="mb-6 text-[17px] leading-8 text-foreground/80" />)}

                <motion.blockquote id="article-key-takeaway" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.62 }} className="my-10 rounded-[3px] bg-[#1a1714] px-7 py-8 text-[#f3eee5] md:my-12 md:px-9 md:py-10">
                  <DeskIllustration topic="reading" />
                  <div className="mb-5 text-[10px] uppercase tracking-[0.16em] text-[#f3eee5]/38">Punto clave</div>
                  <p className="editorial-serif max-w-[680px] text-[clamp(1.8rem,2.65vw,2.65rem)] leading-[1.04] tracking-[-0.018em]">“{post.takeaway}”</p>
                </motion.blockquote>

                <div className="border-t border-foreground/12">
                  {post.sections.map((section, index) => (
                    <motion.section id={`article-section-${index + 1}`} key={section.heading} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: 0.62 }} className="scroll-mt-28 border-b border-foreground/10 py-10 last:border-b-0 md:py-12">
                      <div className="mb-4 flex items-center gap-3"><span className="text-[11px] tracking-[0.12em] text-foreground/34">0{index + 1}</span><span className="h-px w-8 bg-foreground/12" /></div>
                      <h2 className="editorial-serif max-w-[700px] text-[clamp(2.05rem,3vw,3.15rem)] leading-[0.98] tracking-[-0.022em] text-foreground">{section.heading}</h2>
                      <div className="mt-6 max-w-[730px] space-y-6 text-[17px] leading-[1.75] text-foreground/84 md:text-[18px]">
                        {section.paragraphs.map((paragraph, paragraphIndex) => <ArticleParagraph key={paragraph} text={paragraph} className={index === 0 && paragraphIndex === 0 ? "first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:font-serif first-letter:text-[4.1rem] first-letter:leading-[0.72] first-letter:text-foreground" : undefined} />)}
                        {rolloverGuide && post.slug === "california-personal-injury-deadlines" && section.heading === "La evidencia tiene un plazo que nadie escribe" && <ArticleParagraph text="Si el depósito anuncia una subasta, vea [qué preguntar antes de autorizar el traslado de la SUV](/es/blogs/volcadura-suv-california)." />}
                        {rolloverGuide && post.slug === "what-to-do-after-a-car-accident-in-california" && section.heading === "Fotografía más de lo que cree necesitar" && <ArticleParagraph text="Si la SUV volcó, vea [qué fotografiar antes de trasladarla](/es/blogs/volcadura-suv-california)." />}
                      </div>
                    </motion.section>
                  ))}
                </div>

                {support && (
                  <div className="mt-10 grid gap-5 md:grid-cols-2">
                    <div className="rounded-[3px] bg-[#e9e6e1] p-7 md:p-8">
                      <div className="text-[10px] uppercase tracking-[0.15em] text-foreground/38">Ayuda legal relacionada</div>
                      <h2 className="editorial-serif mt-5 text-[1.8rem] leading-[1.02]">{support.relatedLabel}</h2>
                      <p className="mt-4 text-[13px] leading-6 text-foreground/58">{support.relatedBody}</p>
                      <Link to={support.relatedHref} className="mt-6 inline-flex items-center gap-2 text-[12px] font-medium">Explorar esta guía <ArrowRight className="h-4 w-4" /></Link>
                    </div>
                    <div className="rounded-[3px] border border-foreground/10 p-7 md:p-8">
                      <div className="text-[10px] uppercase tracking-[0.15em] text-foreground/38">Fuentes primarias</div>
                      <div className="mt-5 border-t border-foreground/10">
                        {support.sources.map((source) => <a key={source.href} href={source.href} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-4 border-b border-foreground/10 py-4 text-[12px] leading-5"><span>{source.label}</span><ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-1" /></a>)}
                      </div>
                    </div>
                  </div>
                )}

                <ArticleAuthorBio slug={post.slug} locale="es" />

                <div className="mt-8 border-t border-foreground/12 pt-6 text-[12px] leading-5 text-foreground/46">Este artículo ofrece información general y no constituye asesoría legal. Los asuntos específicos dependen de sus propios hechos, plazos, demandados, seguro y ley aplicable.</div>
              </div>
            </div>
          </div>
        </div>
      </article>

      <PageReadingNote notes={readingNotes} />

      {related && (
        <section className="relative z-10 border-t border-foreground/10 bg-[#e9e6e1] py-14 md:py-18">
          <div className="site-shell"><span className="text-[11px] text-foreground/44">Leer después</span><Link to={`/es/blogs/${related.slug}`} className="group mt-4 grid gap-7 lg:grid-cols-[1fr_0.7fr] lg:items-end"><h2 className="editorial-serif max-w-[760px] text-[clamp(2.25rem,3.5vw,3.8rem)] leading-[0.96] tracking-[-0.023em]">{related.title}</h2><div className="flex items-center justify-between border-t border-foreground/15 pt-4 text-[12px] text-foreground/64"><span>{related.category}</span><span className="inline-flex items-center gap-2 transition-transform duration-300 group-hover:translate-x-1">Leer artículo <ArrowRight className="h-4 w-4" /></span></div></Link></div>
        </section>
      )}

      <div className="relative z-10"><SpanishFooter /></div>
    </div>
  );
};

export default EsBlogDetail;
