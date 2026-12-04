import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ArrowLink, Button } from "@/components/ui/button";

const results = [
  {
    label: "Single-client recovery",
    amount: "$1 Million",
    detail: "Largest individual recovery reported by the firm.",
  },
  {
    label: "Client recoveries",
    amount: "$100 Million+",
    detail:
      "Total reported by the firm across client matters. Prior results do not guarantee a similar outcome.",
  },
  {
    label: "Practice history",
    amount: "Since 2015",
    detail: "Independent personal injury practice in Buena Park.",
  },
];

export default function HomepageResults() {
  const rail = useRef<HTMLDivElement>(null);
  function move(direction: number) {
    const row = rail.current;
    if (!row) return;
    const current = Math.round(row.scrollLeft / row.clientWidth);
    const next = (current + direction + results.length) % results.length;
    row.scrollTo({
      left: next * row.clientWidth,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <section id="case-results">
      <h2>Case Results</h2>
      <p className="hm-case-setlmnt-text-count">$100,000,000+</p>
      <p className="hm-case-setlmnt-tittle">
        $100 Million+ Recovered for Clients
      </p>
      <div ref={rail} className="results-rail">
        {results.map((result) => (
          <div className="result-slide" key={result.label}>
            <article>
              <span>{result.label}</span>
              <h3>{result.amount}</h3>
              <p>{result.detail}</p>
            </article>
          </div>
        ))}
      </div>
      <div className="result-controls">
        <Button
          variant="round"
          aria-label="Previous case result"
          onClick={() => move(-1)}
        >
          <ChevronLeft />
        </Button>
        <Button
          variant="round"
          aria-label="Next case result"
          onClick={() => move(1)}
        >
          <ChevronRight />
        </Button>
      </div>
      <ArrowLink variant="ink" href="/results">
        View All Case Results
      </ArrowLink>
    </section>
  );
}
