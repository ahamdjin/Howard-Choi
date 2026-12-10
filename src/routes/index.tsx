import { createFileRoute } from "@tanstack/react-router";
import ApprovedHomepage from "@/components/home/ApprovedHomepage";
import { absoluteUrl, buildSeo } from "@/lib/seo";

const homepageTitle = "Buena Park Personal Injury Lawyer | Free Consultation";

export const Route = createFileRoute("/")({
  head: () => {
    const seo = buildSeo({
      title: homepageTitle,
      description: "Buena Park injury lawyer Howard Choi helps with accident claims across Orange and Los Angeles counties. Direct attorney communication. Free consultation.",
      path: "/",
      alternatePath: "/ko",
      locale: "en-US",
    });

    return {
      ...seo,
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${absoluteUrl("/")}#webpage`,
          url: absoluteUrl("/"),
          name: homepageTitle,
          inLanguage: "en-US",
          isPartOf: { "@id": `${absoluteUrl("/")}#website` },
          about: { "@id": `${absoluteUrl("/")}#legal-service` },
          mainEntity: { "@id": `${absoluteUrl("/")}#legal-service` },
          contributor: { "@id": `${absoluteUrl("/")}#howard-choi` },
        }),
      }],
    };
  },
  component: ApprovedHomepage,
});
