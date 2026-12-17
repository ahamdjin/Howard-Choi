import { useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Phone,
  MessagesSquare,
  Handshake,
  ClipboardCheck,
  Languages,
  Calculator,
  type LucideIcon,
} from "lucide-react";
import { brand } from "@/data/injurySite";
import { responsiveImageProps } from "@/lib/responsive-images";
import boardroom from "@/assets/law-firm/hero-city-boardroom.webp";
import office from "@/assets/law-firm/hero-law-office.webp";
import conversation from "@/assets/editorial-library/consultation-8111887.webp";
import documents from "@/assets/law-firm/reviewing-documents.jpg";
import courthouse from "@/assets/law-firm/hero-courthouse.webp";
import palms from "@/assets/law-firm/suburban-palms.jpg";
import meeting from "@/assets/editorial-library/consultation-8112231.webp";
import WebsiteInquiryForm from "@/components/WebsiteInquiryForm";
import { TopicVisual } from "@/components/editorial/TopicVisual";
import { PageReadingNote } from "@/components/editorial/PageReadingNote";
import readingNotes from "../../../content/learning/page-reading-notes/site.json";
import SiteDepthSection from "@/components/SiteDepthSection";
import "./about-landing.css";

const license = "https://apps.calbar.ca.gov/attorney/Licensee/Detail/284364";
const chapters = [
  {
    date: "CPA",
    title: "A start in accounting",
    copy: "Before practicing law, Howard worked in accounting. Today he uses that experience to trace lost income through pay stubs, invoices and business records.",
    image: documents,
  },
  {
    date: "2012",
    title: "Becoming a lawyer",
    copy: "Howard joined the California Bar in October 2012. At another firm, he handled cases on behalf of other attorneys.",
    image: courthouse,
  },
  {
    date: "2015",
    title: "Opening his own firm",
    copy: "In 2015, Howard opened his practice so clients could speak directly with the lawyer making decisions about their case.",
    image: office,
  },
  {
    date: "Today",
    title: "Rooted in Buena Park",
    copy: "Former clients now refer friends and family to the Buena Park office, where Howard serves people across Orange and Los Angeles counties.",
    image: palms,
  },
];

function FirmJourney() {
  const rail = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const go = (index: number) => {
    const row = rail.current;
    if (!row) return;
    const item = row.children[
      (index + chapters.length) % chapters.length
    ] as HTMLElement;
    row.scrollTo({ left: item.offsetLeft });
  };
  return (
    <section id="focus" className="bp-width bp-space" aria-label="Firm history">
      <h2>The story of our firm</h2>
      <p>From accounting to personal injury law in Buena Park.</p>
      <div
        className="bp-journey"
        ref={rail}
        onScroll={({ currentTarget: row }) => {
          const step = (row.children[1] as HTMLElement).offsetLeft;
          if (step)
            setCurrent(
              Math.min(
                chapters.length - 1,
                Math.max(0, Math.round(row.scrollLeft / step)),
              ),
            );
        }}
      >
        {chapters.map(({ image, date, title, copy }) => (
          <article key={date}>
            <div>
              <img {...responsiveImageProps(image)} src={image} alt="" />
              <strong>{date}</strong>
            </div>
            <div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="bp-controls">
        <button aria-label="Previous milestone" onClick={() => go(current - 1)}>
          <ChevronLeft />
        </button>
        {chapters.map(({ date, title }, i) => (
          <button
            key={date}
            aria-label={title}
            aria-current={current === i ? "step" : undefined}
            onClick={() => go(i)}
          >
            <span />
          </button>
        ))}
        <button aria-label="Next milestone" onClick={() => go(current + 1)}>
          <ChevronRight />
        </button>
      </div>
    </section>
  );
}

const values: [LucideIcon, string, string][] = [
  [
    MessagesSquare,
    "Direct access",
    "Clients should be able to communicate directly with the people handling their personal injury claim.",
  ],
  [
    Handshake,
    "Personal case handling",
    "The firm was built so injured clients do not feel like another file number moving through a large system.",
  ],
  [
    ClipboardCheck,
    "Clear communication",
    "Clients should understand where the case stands, what information still matters, and what happens next.",
  ],
  [
    Languages,
    "Language support",
    "California Bar No. 284364, direct lawyer access, and English and Korean communication with Howard. Spanish assistance is also available at the office.",
  ],
  [
    Calculator,
    "Financial experience",
    "The CPA background helps Howard understand and organize the financial side of a personal injury claim, not just the medical side.",
  ],
];
const PhoneLink = () => (
  <a className="bp-btn" href={brand.phoneHref}>
    <Phone size={17} />
    {brand.phoneDisplay}
  </a>
);

export function AboutLanding() {
  return (
    <div className="bp-firm">
      <section className="bp-cover">
        <img
          {...responsiveImageProps(boardroom, "90vw")}
          loading="eager"
          fetchPriority="high"
          src={boardroom}
          alt=""
        />
        <span className="bp-tag">Buena Park Injury Lawyer</span>
        <h1>About Our Firm</h1>
        <div className="bp-actions">
          <a className="bp-btn outline-btn" href="#consultation">
            Get a free consultation <ArrowRight size={17} />
          </a>
          <PhoneLink />
        </div>
      </section>
      <div className="bp-sand">
        <section className="bp-width bp-space bp-who">
          <div>
            <h2>Who are we?</h2>
            <p>
              A Buena Park personal injury firm built around direct access.
              Howard Choi opened his own practice in 2015 after several years
              handling cases for other lawyers. He wanted more control over how
              injury cases were handled and, more importantly, how clients were
              treated.
            </p>
            <p>
              The goal was simple. Direct communication, consistent updates, and
              a client who never feels like just another file number.
            </p>
            <a className="bp-link" href="#attorney">
              Who will handle your injury case? <ArrowRight size={17} />
            </a>
          </div>
          <img
            {...responsiveImageProps(conversation)}
            src={conversation}
            alt="Two people discussing paperwork across a desk"
          />
        </section>
      </div>
      <FirmJourney />
      <div className="bp-sand bp-space">
        <div className="bp-width bp-stack">
          <section id="attorney" className="bp-feature">
            <div>
              <h2>Meet Howard Choi</h2>
              <p>
                When the firm accepts your case, Howard handles it personally.
                If an injury has cut into your earnings, his accounting
                background helps him look beyond a single pay stub, especially
                if you work for yourself.
              </p>
              <a className="bp-link" href="/attorney">
                Read Howard’s profile <ArrowUpRight size={18} />
              </a>
            </div>
            <img
              {...responsiveImageProps(office)}
              src={office}
              alt="Law books and scales beside a desk"
            />
          </section>
          <section id="working" className="bp-mission">
            <span className="bp-tag">Our mission</span>
            <h2>Why personal injury law?</h2>
            <p>
              What drew Howard to personal injury law was how uneven the playing
              field can become after an accident. An injured person may suddenly
              be dealing with medical bills, missed work, pain, vehicle damage
              and insurance calls, while the insurance company handles claims
              every day. His role is to understand that system, protect the
              client's interests, and make the process less one-sided.
            </p>
            <div className="bp-statement">
              <svg viewBox="0 0 150 150" aria-hidden="true">
                <defs>
                  <path
                    id="firm-ring"
                    d="M75 75m-58 0a58 58 0 1 1 116 0a58 58 0 1 1 -116 0"
                  />
                </defs>
                <text fontSize="12" fontWeight="700">
                  <textPath href="#firm-ring" textLength="362">
                    BUENA PARK INJURY LAWYER • BUENA PARK INJURY LAWYER •{" "}
                  </textPath>
                </text>
                <ArrowUpRight
                  x="28"
                  y="28"
                  width="94"
                  height="94"
                  strokeWidth="3"
                />
              </svg>
              <strong>
                The insurance company has a process it uses every day. An
                injured person should have someone who understands that process,
                the evidence, and the financial impact of the claim.
              </strong>
            </div>
          </section>
          <section>
            <span className="bp-tag">Our values</span>
            <h2>What you can expect from us</h2>
            <div className="bp-values">
              {values.map(([Icon, title, copy], i) => (
                <article key={title}>
                  <div className="bp-art">
                    <Icon size={84} strokeWidth={1.35} aria-hidden="true" />
                  </div>
                  <h3>
                    {i + 1}. {title}
                  </h3>
                  <p>{copy}</p>
                </article>
              ))}
              <div className="bp-invite">
                <h3>Unsure what’s next?</h3>
                <p>
                  Start with your most pressing question. You can call while
                  you’re waiting for a report or a medical bill.
                </p>
                <PhoneLink />
              </div>
            </div>
          </section>
          <section>
            <h2>Our firm by the numbers</h2>
            <div className="bp-facts">
              {[
                "Independent practice",
                "California admission",
                "Accounting background",
                "Office languages",
              ].map((label, i) => (
                <a
                  key={label}
                  href={["#focus", license, "#process", "#team"][i]}
                >
                  <strong>{["2015", "2012", "CPA", "3"][i]}</strong>
                  {label}
                  <ArrowUpRight size={18} />
                </a>
              ))}
            </div>
          </section>
          <section className="bp-detail" id="process">
            <div>
              <span className="bp-tag">Accounting & law</span>
              <h2>What a pay stub can miss</h2>
              <p>
                Before his legal career, Howard worked in accounting and became
                a CPA. That background still matters in personal injury cases,
                especially for self-employed clients, business owners, and
                claims involving complicated lost-income calculations. Proving
                what an accident cost someone financially can require much more
                than looking at one paycheck.
              </p>
              <a
                className="bp-link"
                href="/blogs/prove-lost-wages-after-car-accident-california"
              >
                How Howard reviews lost income <ArrowRight size={16} />
              </a>
            </div>
            <div className="bp-ledger">
              <h3>
                Sometimes a lost-income claim cannot be explained by one pay
                stub.
              </h3>
              <strong>Self-employed clients</strong>
              <p>
                For self-employed clients, lost income may require tax returns,
                invoices, business records and a more careful financial
                analysis.
              </p>
              <strong>Business owners</strong>
              <p>
                A business owner's injury can affect revenue, workload and
                earning capacity in ways a normal pay stub does not show.
              </p>
            </div>
          </section>
          <section id="team" className="bp-feature">
            <img
              {...responsiveImageProps(palms)}
              src={palms}
              alt="Palms in north Orange County"
            />
            <div>
              <h2>English, Korean and Spanish at the office</h2>
              <p>
                Howard grew up in a Korean household and understands both the
                language and the culture. He knows how much harder an already
                stressful legal problem becomes when someone is not fully
                comfortable communicating in English. Korean-speaking clients
                can discuss the process with someone who understands that
                context, and Spanish assistance is also available at the office.
              </p>
              <div className="bp-actions">
                <a href="/ko/about" lang="ko">
                  한국어
                </a>
                <a href="/es/about" lang="es">
                  Español
                </a>
              </div>
            </div>
          </section>
          <section id="law-firm" className="bp-detail">
            <div>
              <h2>Before hiring a personal injury firm, ask one question.</h2>
              <p>
                “Who is actually going to handle my case?” Howard wishes more
                people asked that before signing with a firm they saw on a
                billboard. The lawyer in the advertisement may not be the person
                you communicate with after signing. Ask who your point of
                contact will be, who makes the important decisions on your case,
                and whether you will actually have access to your lawyer. At
                this firm, Howard Choi is the lawyer handling the case. His
                California State Bar No. is 284364.
              </p>
              <a href={license} className="bp-link">
                Check the State Bar record <ArrowUpRight size={16} />
              </a>
            </div>
            <div>
              <h2>What accident victims often get wrong</h2>
              <p>
                One of the most common assumptions Howard hears is that the
                insurance company will automatically be fair because the
                accident was not the client's fault. Another is focusing only on
                vehicle damage while delaying attention to injuries. What
                someone does early after a car accident or other injury can
                affect the claim later.
              </p>
              <p>
                That is why the first conversation focuses on the timeline,
                medical treatment, available evidence, insurance information,
                missed work and anything that could become harder to prove
                later. A personal injury claim is easier to evaluate when the
                record is built early instead of reconstructed months afterward.
              </p>
            </div>
          </section>
          <section
            className="bp-form"
            id="consultation"
            aria-labelledby="bp-message"
          >
            <div>
              <img
                {...responsiveImageProps(meeting)}
                src={meeting}
                alt="People reviewing paperwork together"
              />
              <div>
                <h2>Let’s talk about your next step.</h2>
                <PhoneLink />
                <a className="bp-link" href="/contact#calendar">
                  Schedule a free consultation <ArrowRight size={16} />
                </a>
              </div>
            </div>
            <div>
              <h2 id="bp-message">Request a free consultation</h2>
              <p>Please leave out confidential details.</p>
              <WebsiteInquiryForm locale="en" prominentSubmit />
            </div>
          </section>
          <section id="local" className="bp-local">
            <div>
              <h2>Visit us in Buena Park</h2>
              <p>{brand.address}</p>
              <a className="bp-link" href={brand.mapsHref}>
                Get directions <ArrowUpRight size={16} />
              </a>
            </div>
            <a href="/locations" className="bp-btn outline-btn">
              See the local accident guides <ArrowRight size={16} />
            </a>
          </section>
        </div>
      </div>
      <div className="bp-width bp-space">
        <TopicVisual pagePath="/about" />
      </div>
      <SiteDepthSection locale="en" topic="about" />
      <PageReadingNote notes={readingNotes} />
      <nav className="bp-width bp-nav" aria-label="About the firm">
        <a href="/practice-areas">Practice areas</a>
        <a href="/about/our-difference">Our difference</a>
        <a href="/about/what-to-expect">What to expect</a>
        <a href="/faqs">FAQs</a>
        <a href="/about/zero-fee-guarantee">Zero fee guarantee</a>
        <a href="/#reviews">Client reviews</a>
      </nav>
      <section className="bp-width bp-bottom">
        <h2>Clarity starts with one conversation.</h2>
        <div className="bp-actions">
          <PhoneLink />
          <a className="bp-btn outline-btn" href="#consultation">
            Free consultation
          </a>
        </div>
      </section>
    </div>
  );
}
