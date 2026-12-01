import { getBlogBySlug } from "@/data/blogs";

const eBikeLaws = "california-e-bike-laws";
const proposition213 = "california-proposition-213-uninsured-car-accident";
const rentalCrash = "rental-car-accident-california";

const guidesByPage: Partial<Record<string, readonly string[]>> = {
  "/learning-hub": [eBikeLaws, proposition213, rentalCrash],
  "/blogs/guides": [eBikeLaws, proposition213, rentalCrash],
  "/practice-areas/bicycle-accidents": [eBikeLaws],
  "/practice-areas/personal-injury": [proposition213],
  "/faqs/bicycle-accidents": [eBikeLaws],
  "/faqs/insurance-claim": [proposition213, rentalCrash],
  "/locations/buena-park": [eBikeLaws, rentalCrash],
  "/locations/anaheim": [eBikeLaws, rentalCrash],
};

export function PublishedGuideLinks({ page, className = "mt-5 space-y-3" }: { page: string; className?: string }) {
  const guides = (guidesByPage[page] ?? []).flatMap(slug => {
    const post = getBlogBySlug(slug);
    return post ? [post] : [];
  });
  if (!guides.length) return null;

  return (
    <ul aria-label="Related California guides" className={className}>
      {guides.map(({ slug, title }) => (
        <li key={slug}><a className="underline underline-offset-4" href={`/blogs/${slug}`}>{title}</a></li>
      ))}
    </ul>
  );
}
