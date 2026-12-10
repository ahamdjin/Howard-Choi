import { Phone } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FAQ from "@/components/FAQ";
import ClientSuccessFeature from "@/components/ClientSuccessFeature";
import HomeServiceAreas from "@/components/HomeServiceAreas";
import Locations from "@/components/Locations";
import TrustBadges from "@/components/TrustBadges";
import { ButtonLink, ArrowLink } from "@/components/ui/button";
import HomepageResults from "./HomepageResults";
import "@/styles/home-editorial.css";
import "@/styles/approved-homepage.css";
import AaoaTop100WebpAsset from "@/assets/law-firm/badges/aaoa-top-100.webp";
import NaopiaTopTenAttorney2025WebpAsset from "@/assets/law-firm/badges/naopia-top-ten-attorney-2025.webp";
import TruckingTrialLawyersTop10WebpAsset from "@/assets/law-firm/badges/trucking-trial-lawyers-top-10.webp";
import BbbAccreditedBusinessWebpAsset from "@/assets/law-firm/badges/bbb-accredited-business.webp";
import SigningMedicalForm960WebpAsset from "@/assets/law-firm/responsive/signing-medical-form-960.webp";
import GuideIconsSvgAsset from "@/assets/law-firm/homepage/guide-icons.svg?no-inline";
import SceneCrashWebpAsset from "@/assets/law-firm/homepage/scene-crash.webp";
import SceneTruckWebpAsset from "@/assets/law-firm/homepage/scene-truck.webp";
import SceneCrossingWebpAsset from "@/assets/law-firm/homepage/scene-crossing.webp";
import SceneCareWebpAsset from "@/assets/law-firm/homepage/scene-care.webp";
import CarCollision960WebpAsset from "@/assets/law-firm/responsive/car-collision-960.webp";
import TruckHighway960WebpAsset from "@/assets/law-firm/responsive/truck-highway-960.webp";
import MotorcycleRoad960WebpAsset from "@/assets/law-firm/responsive/motorcycle-road-960.webp";
import PedestrianCrossing960WebpAsset from "@/assets/law-firm/responsive/pedestrian-crossing-960.webp";
import MedicalCare960WebpAsset from "@/assets/law-firm/responsive/medical-care-960.webp";
import FamilySupport960WebpAsset from "@/assets/law-firm/responsive/family-support-960.webp";
import CollisionDamage960WebpAsset from "@/assets/law-firm/responsive/collision-damage-960.webp";
import WetFloor960WebpAsset from "@/assets/law-firm/responsive/wet-floor-960.webp";
import BuenaParkCityHallWebpAsset from "@/assets/law-firm/buena-park-city-hall.webp";
import officeInterior from "@/assets/law-firm/responsive/hero-law-office-960.webp";
export default function ApprovedHomepage() {
  return (
    <div className="approved-homepage overflow-x-clip">
      <a className="home-skip-link" href="#home-main">
        Skip to main content
      </a>
      <Navigation />
      <main id="home-main" tabIndex={-1}>
        <section id="home-hero">
          <div className="home-hero-panel">
            <p className="hero-brand">Personal Injury</p>
            <h1>
              Buena Park{" "}
              <br />
              <em>Personal Injury Lawyer</em>
            </h1>
            <p className="hero-intro">
              After a <a className="underline underline-offset-4" href="/practice-areas/car-accidents">car crash</a>{" "}
              or other serious injury, Howard Choi helps you understand what
              evidence to keep, how to respond to the insurer, and what to do
              next. Schedule a free consultation with his Buena Park office.
            </p>
            <div className="hero-recognition">
              <img
                alt="American Academy of Attorneys"
                src={AaoaTop100WebpAsset}
              />
              <img
                alt="National Academy of Personal Injury Attorneys"
                src={NaopiaTopTenAttorney2025WebpAsset}
              />
              <img
                alt="Trucking Trial Lawyers"
                src={TruckingTrialLawyersTop10WebpAsset}
              />
              <img
                alt="BBB Accredited Business"
                src={BbbAccreditedBusinessWebpAsset}
              />
            </div>
            <div className="hero-actions">
              <ButtonLink variant="paper" href="tel:+17148448494">
                <Phone aria-hidden="true" />
                Call 714-844-8494
              </ButtonLink>
              <ButtonLink variant="keyline" href="/contact">
                Schedule a consultation
              </ButtonLink>
            </div>
            <a className="mt-4 inline-block text-sm underline underline-offset-4" href="#reviews">
              Read client reviews
            </a>
          </div>
        </section>
        <HomepageResults />
        <section className="choi-offer" id="after-an-offer">
          <div className="choi-inner choi-feature">
            <div className="choi-feature-copy">
              <h2>The insurance company made an offer. What now?</h2>
              <p>
                A check can look reassuring when the first bills arrive. But you
                may still have follow-up visits ahead or shifts you haven’t been
                able to work.
              </p>
              <p>
                For a free consultation, have the offer handy. Tell Howard what
                it covers, what you’re still waiting on, and whether the insurer
                sent a release to sign. If the letter gives you a response date,
                mention it first. If the offer follows a collision, see{" "}
                <a className="underline underline-offset-4" href="/practice-areas/car-accidents">
                  how we review Buena Park car accident claims
                </a>{" "}
                for the records that can help explain the crash and your losses.
              </p>
              <div className="wp-block-button is-style-button-phone">
                <a className="bp-action" href="/contact">
                  Talk through an offer
                </a>
              </div>
            </div>
            <img alt="" loading="lazy" src={SigningMedicalForm960WebpAsset} />
          </div>
        </section>
        <section className="choi-value">
          <div className="choi-inner choi-value-row">
            <div>
              <h2>What goes into a settlement estimate?</h2>
              <p>
                Start with your medical bills and lost income. The calculator
                gives you a starting point for discussing your losses. Your
                recovery, the evidence and the available insurance also matter.
              </p>
            </div>
            <ArrowLink
              id="calculator-action"
              variant="ink"
              href="/case-value-calculator"
            >
              Open the calculator
            </ArrowLink>
          </div>
        </section>
        <div id="injury-guides">
          <Locations />
        </div>
        <section className="bp-section bp-paper" id="first-conversation">
          <div className="choi-inner">
            <div className="bp-split">
              <h2>What needs attention first?</h2>
              <div>
                <p>
                  Your car may still be at the tow yard. A claims adjuster may
                  be calling while you’re trying to arrange your next
                  appointment. Start with the issue that brought you here.
                </p>
                <p>
                  When you call the Buena Park office, tell us who has contacted
                  you and what they asked for. Mention any date on a letter so
                  Howard can review it with you.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="bp-section" id="first-call-checklist">
          <div className="choi-inner">
            <h2>What to bring to your first call</h2>
            <p>
              Start with what you have. You can call while you’re waiting for
              records.
            </p>
            <ul id="consultation-questions" className="bp-checklist">
              <li>
                <svg
                  aria-hidden="true"
                  className="bp-guide-icon"
                  focusable="false"
                  viewBox="0 0 24 24"
                >
                  <use href={GuideIconsSvgAsset + "#MapPin"}></use>
                </svg>
                <h3>Where it happened</h3>
                <p>
                  An intersection, business name or map pin can help identify
                  the scene.
                </p>
              </li>
              <li>
                <svg
                  aria-hidden="true"
                  className="bp-guide-icon"
                  focusable="false"
                  viewBox="0 0 24 24"
                >
                  <use href={GuideIconsSvgAsset + "#FileText"}></use>
                </svg>
                <h3>The report number</h3>
                <p>
                  If an agency responded, write down its name and any number the
                  officer gave you.
                </p>
              </li>
              <li>
                <svg
                  aria-hidden="true"
                  className="bp-guide-icon"
                  focusable="false"
                  viewBox="0 0 24 24"
                >
                  <use href={GuideIconsSvgAsset + "#Camera"}></use>
                </svg>
                <h3>Original photos</h3>
                <p>
                  Keep the full-size files from your phone, including pictures
                  taken before cleanup.
                </p>
              </li>
              <li>
                <svg
                  aria-hidden="true"
                  className="bp-guide-icon"
                  focusable="false"
                  viewBox="0 0 24 24"
                >
                  <use href={GuideIconsSvgAsset + "#Mail"}></use>
                </svg>
                <h3>Insurance correspondence</h3>
                <p>
                  Have the offer, release or adjuster’s message handy, including
                  any response date.
                </p>
              </li>
              <li>
                <svg
                  aria-hidden="true"
                  className="bp-guide-icon"
                  focusable="false"
                  viewBox="0 0 24 24"
                >
                  <use href={GuideIconsSvgAsset + "#CalendarDays"}></use>
                </svg>
                <h3>Upcoming care</h3>
                <p>
                  Note your next visit and any work restrictions your provider
                  gave you.
                </p>
              </li>
            </ul>
          </div>
        </section>
        <section className="bp-section bp-paper" id="after-an-accident">
          <div className="choi-inner">
            <h2>After an accident</h2>
            <div className="bp-scenes">
              <article>
                <img
                  alt=""
                  decoding="async"
                  height="400"
                  loading="lazy"
                  src={SceneCrashWebpAsset}
                  width="640"
                />
                <h3>My car was towed</h3>
                <p>
                  Keep the tow receipt and the yard’s contact details. Ask the
                  yard for an itemized statement showing daily storage charges.
                </p>
              </article>
              <article>
                <img
                  alt=""
                  decoding="async"
                  height="400"
                  loading="lazy"
                  src={SceneTruckWebpAsset}
                  width="640"
                />
                <h3>A commercial truck was involved</h3>
                <p>
                  Save photos showing the company name, cab number and trailer
                  markings. The cab and trailer may carry different names.
                </p>
              </article>
              <article>
                <img
                  alt=""
                  decoding="async"
                  height="400"
                  loading="lazy"
                  src={SceneCrossingWebpAsset}
                  width="640"
                />
                <h3>I was hurt at a crossing</h3>
                <p>
                  Write down your direction of travel, the signal you remember
                  and where witnesses were standing.
                </p>
              </article>
              <article>
                <img
                  alt=""
                  decoding="async"
                  height="400"
                  loading="lazy"
                  src={SceneCareWebpAsset}
                  width="640"
                />
                <h3>I’m arranging follow-up care</h3>
                <p>
                  Keep your discharge instructions with your next appointment
                  date and the number to call if you need to reschedule.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section className="bp-section" id="claim-process">
          <div className="choi-inner">
            <div className="bp-split">
              <div>
                <h2>How an injury claim works</h2>
                <a className="bp-action" href="/about/what-to-expect">
                  What to expect<span aria-hidden="true"> →</span>
                </a>
              </div>
              <ol className="bp-steps">
                <li>
                  <svg
                    aria-hidden="true"
                    className="bp-guide-icon"
                    focusable="false"
                    viewBox="0 0 24 24"
                  >
                    <use href={GuideIconsSvgAsset + "#Search"}></use>
                  </svg>
                  <h3>Reconstruct the accident</h3>
                  <p>
                    Reports, photographs and witness accounts help Howard piece
                    together what happened.
                  </p>
                </li>
                <li>
                  <svg
                    aria-hidden="true"
                    className="bp-guide-icon"
                    focusable="false"
                    viewBox="0 0 24 24"
                  >
                    <use href={GuideIconsSvgAsset + "#ClipboardList"}></use>
                  </svg>
                  <h3>Document the impact</h3>
                  <p>
                    Medical records, bills and missed shifts show what the
                    injury has cost you.
                  </p>
                </li>
                <li>
                  <svg
                    aria-hidden="true"
                    className="bp-guide-icon"
                    focusable="false"
                    viewBox="0 0 24 24"
                  >
                    <use href={GuideIconsSvgAsset + "#ShieldCheck"}></use>
                  </svg>
                  <h3>Review the coverage</h3>
                  <p>
                    Howard checks which insurance policies may apply and
                    discusses any offer with you.
                  </p>
                </li>
                <li>
                  <svg
                    aria-hidden="true"
                    className="bp-guide-icon"
                    focusable="false"
                    viewBox="0 0 24 24"
                  >
                    <use href={GuideIconsSvgAsset + "#Signpost"}></use>
                  </svg>
                  <h3>Decide what comes next</h3>
                  <p>
                    You can weigh an offer against your losses and discuss the
                    options if a settlement falls short.
                  </p>
                </li>
              </ol>
            </div>
          </div>
        </section>
        <section className="home-practices">
          <h2>
            Our <strong>Practice Areas</strong>
          </h2>
          <a className="practice-panel" href="/practice-areas/car-accidents">
            <img src={CarCollision960WebpAsset} alt="" loading="lazy" />
            <h3>Car Accidents</h3>
            <span>
              Buena Park
              <br />
              Injury Lawyer
            </span>
            <p>
              Save the report number, scene photos, repair estimate, and any
              insurance letter.
            </p>
          </a>
          <a className="practice-panel" href="/practice-areas/truck-accidents">
            <img src={TruckHighway960WebpAsset} alt="" loading="lazy" />
            <h3>Truck Accidents</h3>
            <span>
              Buena Park
              <br />
              Injury Lawyer
            </span>
            <p>
              A carrier name, trailer number, or photo of the cab can help
              identify which records to request.
            </p>
          </a>
          <a
            className="practice-panel"
            href="/practice-areas/motorcycle-accidents"
          >
            <img src={MotorcycleRoad960WebpAsset} alt="" loading="lazy" />
            <h3>Motorcycle Accidents</h3>
            <span>
              Buena Park
              <br />
              Injury Lawyer
            </span>
            <p>
              Keep photos of your motorcycle, gear, road surface, and the
              vehicles’ final positions.
            </p>
          </a>
          <a
            className="practice-panel"
            href="/practice-areas/pedestrian-accidents"
          >
            <img src={PedestrianCrossing960WebpAsset} alt="" loading="lazy" />
            <h3>Pedestrian Accidents</h3>
            <span>
              Buena Park
              <br />
              Injury Lawyer
            </span>
            <p>
              Note the crossing, signal, direction of travel, and where
              witnesses stood.
            </p>
          </a>
          <a className="practice-panel" href="/practice-areas/serious-injuries">
            <img src={MedicalCare960WebpAsset} alt="" loading="lazy" />
            <h3>Serious Injuries</h3>
            <span>
              Buena Park
              <br />
              Injury Lawyer
            </span>
            <p>
              A care plan and a record of help needed at home can show how an
              injury affects daily life.
            </p>
          </a>
          <a className="practice-panel" href="/practice-areas/wrongful-death">
            <img src={FamilySupport960WebpAsset} alt="" loading="lazy" />
            <h3>Wrongful Death</h3>
            <span>
              Buena Park
              <br />
              Injury Lawyer
            </span>
            <p>
              Ask Howard which family and financial records will help him
              understand the loss.
            </p>
          </a>
          <a
            className="practice-panel"
            href="/practice-areas/rideshare-accidents"
          >
            <img src={CollisionDamage960WebpAsset} alt="" loading="lazy" />
            <h3>Uber & Lyft Accidents</h3>
            <span>
              Buena Park
              <br />
              Injury Lawyer
            </span>
            <p>
              Keep your trip receipt, app screenshots, and messages about the
              incident.
            </p>
          </a>
          <a className="practice-panel" href="/practice-areas/slip-and-fall">
            <img src={WetFloor960WebpAsset} alt="" loading="lazy" />
            <h3>Slip and Fall</h3>
            <span>
              Buena Park
              <br />
              Injury Lawyer
            </span>
            <p>
              Save photos of the condition, the incident report, and the name of
              the business you contacted.
            </p>
          </a>
          <ArrowLink variant="ink" href="/practice-areas">
            View all practice areas
          </ArrowLink>
        </section>
        <section className="bp-section bp-paper" id="local-crash-data">
          <div className="choi-inner">
            <div className="bp-split">
              <div>
                <h2>Buena Park traffic injuries in 2023</h2>
                <p className="bp-total">227</p>
                <p>People killed or injured in crashes in Buena Park.</p>
              </div>
              <img
                alt="Buena Park City Hall"
                decoding="async"
                height="400"
                loading="lazy"
                src={BuenaParkCityHallWebpAsset}
                width="640"
              />
            </div>
            <dl className="bp-stats">
              <div>
                <dt>Motorcyclists</dt>
                <dd>13</dd>
              </div>
              <div>
                <dt>Pedestrians</dt>
                <dd>11</dd>
              </div>
              <div>
                <dt>Bicyclists</dt>
                <dd>15</dd>
              </div>
              <div>
                <dt>People in alcohol-involved crashes</dt>
                <dd>19</dd>
              </div>
            </dl>
            <p className="bp-note">
              Categories can overlap.{" "}
              <a href="https://www.ots.ca.gov/rankings/buena-park-2023/">
                Source: California Office of Traffic Safety
              </a>
            </p>
            <p>
              If you were hurt near the I-5 and SR-91 interchange, note the ramp
              and direction of travel. The{" "}
              <a href="/locations/buena-park">
                Buena Park collision report guide
              </a>{" "}
              explains where to request the report. For help keeping track of
              photos, insurance letters and repair records, see{" "}
              <a href="/blogs/what-to-do-after-a-car-accident-in-california">
                what to do after a car accident in California
              </a>
              .
            </p>
          </div>
        </section>
        <section className="bp-section bp-dark" id="your-attorney">
          <div className="choi-inner">
            <div className="bp-profile">
              <img
                alt=""
                decoding="async"
                height="1000"
                loading="lazy"
                src={officeInterior}
                width="800"
              />
              <div className="bp-profile-copy">
                <p className="bp-eyebrow">Your attorney</p>
                <h2 id="approach" className="scroll-mt-28">Howard Choi</h2>
                <p>
                  Howard opened his independent practice in Buena Park in 2015.
                  He represents injured people across Orange and Los Angeles
                  counties from his{" "}
                  <a className="underline underline-offset-4" href="/locations/buena-park">
                    office on Beach Boulevard
                  </a>
                  .
                </p>
                <p>
                  When you bring him an insurance letter or a settlement offer,
                  he reviews it alongside your treatment records and the
                  evidence from the accident. You can ask what the offer covers
                  and what decisions are still yours to make.
                </p>
                <dl>
                  <div>
                    <dt>California Bar admission</dt>
                    <dd>October 2, 2012</dd>
                  </div>
                  <div>
                    <dt>Law school</dt>
                    <dd>William Howard Taft University</dd>
                  </div>
                </dl>
                <div className="bp-actions">
                  <a className="bp-action" href="/attorney">
                    Read Howard’s profile<span aria-hidden="true"> →</span>
                  </a>
                  <a
                    className="bp-text"
                    href="https://apps.calbar.ca.gov/attorney/Licensee/Detail/284364"
                  >
                    Verify State Bar No. 284364
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <ClientSuccessFeature />
        <section className="bp-section bp-paper" id="visit-the-office">
          <div className="choi-inner">
            <div className="bp-split">
              <div className="office-details">
                <h2>
                  Visit our
                  <br />
                  Buena Park office
                </h2>
                <address>
                  <strong>6301 Beach Blvd, Suite 216</strong>
                  <br />
                  Buena Park, CA 90621
                </address>
                <div className="office-actions">
                  <a
                    className="bp-action"
                    href="https://www.google.com/maps/place/Buena+Park+Injury+Lawyer/@33.868851,-118.0013508,17z/data=!3m1!4b1!4m6!3m5!1s0x80dd2ba112d784eb:0xddb1dce440eff6fb!8m2!3d33.868851!4d-117.9987705!16s%2Fg%2F11nvy6qqf7"
                  >
                    Get directions<span aria-hidden="true"> →</span>
                  </a>{" "}
                  <a className="bp-text" href="tel:+17148448494">
                    714-844-8494
                  </a>
                </div>
              </div>
              <iframe
                loading="lazy"
                src="https://www.google.com/maps?q=6301+Beach+Blvd+Suite+216+Buena+Park+CA+90621&amp;output=embed"
                title="Map of the Buena Park office"
              ></iframe>
            </div>
          </div>
        </section>
        <div id="first-call-questions">
          <FAQ />
        </div>
        <div id="service-locations">
          <HomeServiceAreas />
        </div>
        <section className="bp-section bp-paper" id="talk-to-the-office">
          <div className="choi-inner">
            <div className="bp-split">
              <h2>Prefer to talk it through?</h2>
              <div>
                <p>
                  Call the Buena Park office for a free first conversation.
                  Assistance is available in English, Korean and Spanish.
                </p>
                <a className="bp-action" href="tel:+17148448494">
                  Call 714-844-8494<span aria-hidden="true"> →</span>
                </a>
              </div>
            </div>
          </div>
        </section>
        <div id="recognition">
          <TrustBadges />
        </div>
        <section className="bp-section bp-dark" id="request-consultation">
          <div className="choi-inner">
            <div className="bp-contact-grid">
              <div>
                <p className="bp-brand">Buena Park Injury Lawyer</p>
                <h2 id="booking">Request a free consultation</h2>
                <p>
                  Tell us where you were hurt and how you’d like us to reach
                  you.
                </p>
              </div>
              <div className="bp-contact-panel">
                <h3>Ask for a callback</h3>
                <p>
                  Use our consultation form to share your contact details and a
                  brief description of what happened.
                </p>
                <a className="bp-action" href="/contact">
                  Open consultation form<span aria-hidden="true"> →</span>
                </a>
                <a className="bp-text" href="tel:+17148448494">
                  Or call 714-844-8494
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
