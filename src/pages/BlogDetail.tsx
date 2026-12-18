import { guidePhotography as photos } from "@/data/guidePhotography";
import "@/components/editorial/photo-guides.css";
import { SkidComparison } from "@/components/blog/SkidComparison";
import { guidanceArt, SectionArt } from "@/components/editorial/CrashSectionVisual";
import { PageReadingNote } from "@/components/editorial/PageReadingNote";
import readingNotes from "../../content/learning/page-reading-notes/articles-en.json";
import { pageVisualAfter } from "@/data/pageVisualPlans";
import { TopicVisual } from "@/components/editorial/TopicVisual";
import { withEnglishSourceDepth } from "@/lib/english-source-depth";
import { ClaimVisualStory } from "@/components/editorial/ClaimVisualStory";
import { ContentBlocks } from "@/components/editorial/ContentBlocks";
import { ContentPhoto } from "@/components/editorial/ContentPhoto";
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
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { blogPosts, getBlogBySlug } from "@/data/blogs";
import "@/components/editorial/claim-guidance.css";

const skidSectionPhotos: Record<string, { src: string; alt: string }> = {
  "Use the approach to a curve to set your margin": photos.skidCurve,
  "What vehicle safety systems can do": photos.dashboard,
  "If a skid leads to a collision": photos.rainView,
  "Prepare questions for a skid-related claim review": photos.writtenNotes,
  "Preserve what happened before the skid, not only the final damage": photos.treadGauge,
  "Why tires lose grip": photos.skidGrip,
  "Adjust your driving to the hazard you can see": photos.skidRain,
  "Check the car before you need to rely on it": photos.skidCheck,
  "Make the decision before the curve": photos.skidRoad,
  "Reconstructing a skid when accounts disagree": photos.skidDriver,
};

const nextGuideBySlug: Record<string, string> = {
  "what-is-auto-liability-insurance-california": "uber-lyft-accident-insurance-california",
  "what-to-do-after-a-car-accident-in-california": "california-rear-end-collision-fault-evidence",
  "california-bicycle-accident-guide": "california-bicycle-accident-evidence-and-insurance",
  "california-motorcycle-license-permit-requirements": "california-motorcycle-helmet-laws-after-crash",
  "mopeds-vs-scooters-california": "california-electric-scooter-accident-evidence",
  "california-bicycle-accident-evidence-and-insurance": "california-bicycle-accident-guide",
  "california-motorcycle-helmet-laws-after-crash": "california-motorcycle-accident-guide",
  "california-electric-scooter-accident-evidence": "mopeds-vs-scooters-california",
  "californias-minimum-speed-law": "california-basic-speed-law-driving-too-fast-for-conditions",
  "car-accidents-what-is-a-skid-and-how-can-you-avoid-them": "california-basic-speed-law-driving-too-fast-for-conditions",
  "california-truck-accident-guide": "caltrans-quickmap-work-zone-lane-closures",
  "truck-accident-evidence-eld-records-california": "caltrans-quickmap-work-zone-lane-closures",
  "workers-comp-step-by-step-process-of-filing-a-workers-comp-claim-in-california": "cumulative-trauma-workers-comp-california",
  "california-basic-speed-law-driving-too-fast-for-conditions": "car-accidents-what-is-a-skid-and-how-can-you-avoid-them",
  "caltrans-quickmap-work-zone-lane-closures": "unsafe-lane-change-accident-fault-california",
  "cumulative-trauma-workers-comp-california": "workers-comp-step-by-step-process-of-filing-a-workers-comp-claim-in-california",
  "unsafe-lane-change-accident-fault-california": "right-of-way-accident-claims-california",
  "california-pedestrian-accident-guide": "california-jaywalking-pedestrian-accident-fault",
  "third-party-car-insurance-claim-california": "report-track-progressive-car-accident-claim-california",
  "right-of-way-accident-claims-california": "california-jaywalking-pedestrian-accident-fault",
  "california-jaywalking-pedestrian-accident-fault": "right-of-way-accident-claims-california",
  "report-track-progressive-car-accident-claim-california": "car-insurance-claim-denied-california",
};

const contextualArticleLinks: Record<string, { heading: string; target: string; paragraph: string }> = {
  "cumulative-trauma-workers-comp-california": {
    heading: "What to keep if your hours, employer or duties change",
    target: "what-does-a-disability-attorney-do-california",
    paragraph: "If a separate disability benefits notice arrives, check who issued it. This guide explains [what a disability attorney can do with a denial or appeal](/blogs/what-does-a-disability-attorney-do-california).",
  },
  "prove-lost-wages-after-car-accident-california": {
    heading: "Keep income loss, paid leave, and benefits on separate lines",
    target: "what-does-a-disability-attorney-do-california",
    paragraph: "A denial of disability benefits raises a different question from how much pay you missed. See [who can help with a disability benefits appeal](/blogs/what-does-a-disability-attorney-do-california) before responding to the notice.",
  },
  "what-does-a-disability-attorney-do-california": {
    heading: "Does a disability benefits claim replace a personal injury claim?",
    target: "prove-lost-wages-after-car-accident-california",
    paragraph: "If a crash interrupted your work, [match missed shifts to your pay records](/blogs/prove-lost-wages-after-car-accident-california) to document the income loss separately from benefit payments.",
  },
  "california-bicycle-accident-guide": {
    heading: "Know the Rules: Key California Laws for Cyclists",
    target: "california-e-bike-laws",
    paragraph: "If you ride an electric bicycle, use the [California e-bike laws guide](/blogs/california-e-bike-laws) to check its class, helmet requirements, and which routes permit it.",
  },
  "california-bicycle-accident-evidence-and-insurance": {
    heading: "The bicycle, helmet and clothing can become evidence",
    target: "california-e-bike-laws",
    paragraph: "For an electric bicycle, save the frame label and any riding-mode records. Our [California e-bike rules and crash guide](/blogs/california-e-bike-laws) explains how to identify the class and what to preserve.",
  },
  "california-electric-scooter-accident-evidence": {
    heading: "Which California scooter rules might matter after a crash?",
    target: "california-e-bike-laws",
    paragraph: "If the device involved was a pedal-equipped electric bicycle, check the [California e-bike classes and riding rules](/blogs/california-e-bike-laws) for the rules that apply to that type of vehicle.",
  },
  "is-california-a-no-fault-state-or-an-at-fault-state": {
    heading: "What Compensation May Be Available?",
    target: "california-proposition-213-uninsured-car-accident",
    paragraph: "If you believe the other driver caused the crash and your own coverage is in question, see [what California Proposition 213 may limit](/blogs/california-proposition-213-uninsured-car-accident) and which records to check.",
  },
  "third-party-car-insurance-claim-california": {
    heading: "When insurance is missing or the limits are low",
    target: "california-proposition-213-uninsured-car-accident",
    paragraph: "If the coverage question concerns your own vehicle or driving, the [California Proposition 213 guide for uninsured drivers](/blogs/california-proposition-213-uninsured-car-accident) explains which losses may still be considered.",
  },
  "what-to-do-after-a-car-accident-in-california": {
    heading: "Be careful on the first insurance call",
    target: "rental-car-accident-california",
    paragraph: "Were you driving a rented vehicle? Our [California rental car accident checklist](/blogs/rental-car-accident-california) covers the rental company's incident report, towing instructions, and the documents a card benefit provider may request.",
  },
  "rental-car-reimbursement-after-accident-california": {
    heading: "Two ways a rental may be paid",
    target: "rental-car-accident-california",
    paragraph: "If the rental vehicle itself was damaged in a new collision, follow [what to do after a rental car accident in California](/blogs/rental-car-accident-california) for the separate claim and damage bill.",
  },
  "intentional-torts-california": {
    heading: "How to organize an incident with more than one possible claim",
    target: "intentional-infliction-of-emotional-distress-california",
    paragraph: "If the same incident caused severe emotional distress, the [California guide to intentional infliction of emotional distress](/blogs/intentional-infliction-of-emotional-distress-california) explains what a separate claim would need to show and which records can help.",
  },
  "intentional-infliction-of-emotional-distress-california": {
    heading: "How IIED differs from negligence, defamation and emotional distress damages",
    target: "invasion-of-privacy-california",
    paragraph: "If the conduct involved a private recording or disclosure, see the [California invasion of privacy guide](/blogs/invasion-of-privacy-california) for what to save about how the material was obtained and who received it.",
  },
  "invasion-of-privacy-california": {
    heading: "Intrusion into private affairs",
    target: "intentional-torts-california",
    paragraph: "If the incident also involved unwanted physical contact or someone preventing you from leaving, the [California intentional torts guide](/blogs/intentional-torts-california) explains how civil battery and false imprisonment address those facts.",
  },
  "california-personal-injury-deadlines": {
    heading: "The general rule",
    target: "intentional-infliction-of-emotional-distress-california",
    paragraph: "If the claim concerns severe distress caused by deliberate conduct, the [California guide to intentional infliction of emotional distress](/blogs/intentional-infliction-of-emotional-distress-california) explains what you would need to document and which dates to save.",
  },
  "blunt-force-trauma-determining-liability-in-blunt-trauma-lawsuits": {
    heading: "Identifying the responsible parties",
    target: "intentional-torts-california",
    paragraph: "When the injury followed deliberate contact or a confrontation, the [California intentional torts guide](/blogs/intentional-torts-california) explains how civil assault, battery, and negligence differ.",
  },
  "does-car-insurance-follow-the-car-or-driver-california": {
    heading: "What changes if the car belongs to an employer or rental company?",
    target: "rental-car-accident-california",
    paragraph: "If you crashed a rental car, see [what to do after a California rental car accident](/blogs/rental-car-accident-california) for whom to notify and how to check the rental company's damage bill.",
  },
  "california-uninsured-driver-hit-and-run-injury-claims": {
    heading: "A hit-and-run and an uninsured motorist are not identical",
    target: "california-proposition-213-uninsured-car-accident",
    paragraph: "If your own vehicle or driving coverage was in question, see [how Proposition 213 can affect a California crash claim](/blogs/california-proposition-213-uninsured-car-accident) for the insurance records to request and the losses you can still document.",
  },
  "elements-of-negligence-california": {
    heading: "Damages are the losses you can describe and support",
    target: "prove-lost-wages-after-car-accident-california",
    paragraph: "If the crash interrupted your work, see [how to document lost wages after a California car accident](/blogs/prove-lost-wages-after-car-accident-california) with schedules, pay records, and medical work restrictions.",
  },
  "how-much-is-my-personal-injury-case-worth-california": {
    heading: "What a loss-of-income record should look like",
    target: "prove-lost-wages-after-car-accident-california",
    paragraph: "For examples of documenting missed shifts, reduced hours, and canceled client work, see the [guide to proving lost wages after a car accident](/blogs/prove-lost-wages-after-car-accident-california).",
  },
  "california-dog-bite-accidents-guide": {
    heading: "California’s Strict Liability Dog Bite Laws Explained",
    target: "exotic-animal-laws-by-state",
    paragraph: "If your question is whether someone can keep a particular animal, see [how to check exotic animal ownership and permit rules](/blogs/exotic-animal-laws-by-state).",
  },
  "california-personal-injury-guide": {
    heading: "How to file a personal injury claim in California",
    target: "california-defamation-libel-slander-basics",
    paragraph: "If the dispute involves harm to your reputation from something someone said or wrote, see the [California libel and slander guide](/blogs/california-defamation-libel-slander-basics) for the evidence and filing deadline that apply to that type of claim.",
  },
};

const californiaClaimArticleLinks: typeof contextualArticleLinks = {
  "what-to-do-if-someone-hits-your-parked-car-california": {
    "heading": "What if you hit someone else’s parked car?",
    "target": "hit-parked-car-california-what-to-do",
    "paragraph": "If you were driving the moving car, the [California guide to hitting a parked car](/blogs/hit-parked-car-california-what-to-do) walks through what to save, what to do when the owner is absent and how to document your report."
  },
  "notify-the-california-dmv-about-an-accident": {
    "heading": "When California Requires an SR-1",
    "target": "hit-parked-car-california-what-to-do",
    "paragraph": "For a parking-lot collision, our [guide for drivers who hit a parked car](/blogs/hit-parked-car-california-what-to-do) distinguishes the steps at the scene from the DMV filing decision."
  },
  "what-to-do-after-a-car-accident-in-california": {
    "heading": "Get looked at, even if you feel fine",
    "target": "hit-parked-car-california-what-to-do",
    "paragraph": "If the impact involves an unattended vehicle, see [what to do after hitting a parked car in California](/blogs/hit-parked-car-california-what-to-do) for the owner-contact and documentation steps."
  },
  "car-insurance-claim-without-police-report-california": {
    "heading": "Give the insurer a record it can actually use",
    "target": "hit-parked-car-california-what-to-do",
    "paragraph": "If the other car was empty, the [parked-car reporting guide](/blogs/hit-parked-car-california-what-to-do) explains what to record at the scene and what to send the insurer later."
  },
  "what-doctor-to-see-after-car-accident-california": {
    "heading": "What if symptoms start after you get home?",
    "target": "prove-whiplash-car-accident-california",
    "paragraph": "If neck stiffness appears later, use the [California whiplash evidence guide](/blogs/prove-whiplash-car-accident-california) to organize when it started, how it changed and which treatment notes document it."
  },
  "car-accident-pre-existing-injury-california": {
    "heading": "Build a short before-and-after record",
    "target": "prove-whiplash-car-accident-california",
    "paragraph": "If the crash aggravated earlier neck symptoms, the [whiplash documentation guide](/blogs/prove-whiplash-car-accident-california) has a chronology you can use to compare symptoms and activity before and after impact."
  },
  "california-rear-end-collision-fault-evidence": {
    "heading": "Which evidence should you collect first?",
    "target": "prove-whiplash-car-accident-california",
    "paragraph": "Keep the collision evidence separate from your treatment records. The [whiplash guide](/blogs/prove-whiplash-car-accident-california) explains what to document if the crash is followed by neck pain or stiffness."
  },
  "prove-lost-wages-after-car-accident-california": {
    "heading": "What you need to show when you miss work",
    "target": "prove-whiplash-car-accident-california",
    "paragraph": "If neck symptoms changed your duties or schedule, our [guide to documenting whiplash](/blogs/prove-whiplash-car-accident-california) explains how to pair clinician restrictions with the hours you missed."
  },
  "how-long-car-accident-settlement-takes-california": {
    "heading": "After the offer is accepted: release, disbursement and net payment",
    "target": "release-of-all-claims-california-car-accident",
    "paragraph": "Before returning signed paperwork, check the parties, claims and payment terms with our [California release of all claims guide](/blogs/release-of-all-claims-california-car-accident)."
  },
  "what-happens-when-car-is-totaled-california": {
    "heading": "How to check the valuation line by line",
    "target": "release-of-all-claims-california-car-accident",
    "paragraph": "If the insurer sends a release with its vehicle offer, see [how to check what a release covers](/blogs/release-of-all-claims-california-car-accident) while any injury claim is still open."
  },
  "medical-liens-california-injury-settlements": {
    "heading": "3. Who can claim part of my settlement?",
    "target": "release-of-all-claims-california-car-accident",
    "paragraph": "When comparing the settlement and what you may receive, use the [release review checklist](/blogs/release-of-all-claims-california-car-accident) to identify which amounts might still come out of the proceeds."
  },
  "uber-lyft-accident-insurance-california": {
    "heading": "What if the platform and the insurer give different answers?",
    "target": "release-of-all-claims-california-car-accident",
    "paragraph": "The [California release of all claims guide](/blogs/release-of-all-claims-california-car-accident) shows how to compare the parties and claim numbers on the release with the written offer."
  },
  "third-party-car-insurance-claim-california": {
    "heading": "Decide what needs attention first",
    "target": "release-of-all-claims-california-car-accident",
    "paragraph": "When the other driver's carrier sends an offer, check the claim and parties it would close against our [California release guide](/blogs/release-of-all-claims-california-car-accident)."
  }
};

const nextAccidentArticleLinks: typeof contextualArticleLinks = {
  "uber-lyft-accident-insurance-california": {
    "heading": "What if the platform and the insurer give different answers?",
    "target": "uber-accident-settlement-offer-california",
    "paragraph": "If the carrier has sent a dollar amount or release, use the [Uber accident settlement checklist](/blogs/uber-accident-settlement-offer-california) to match the offer to the right claim and identify outstanding expenses."
  },
  "fullerton-uber-lyft-accident-lawyer": {
    "heading": "Compensation that may be available",
    "target": "uber-accident-settlement-offer-california",
    "paragraph": "If an adjuster makes an offer while your treatment is ongoing, compare the release and the losses listed in our [California Uber settlement checklist](/blogs/uber-accident-settlement-offer-california)."
  },
  "california-rideshare-accidents-guide": {
    "heading": "Overview",
    "target": "uber-accident-settlement-offer-california",
    "paragraph": "If a rideshare insurer has already made an offer, the [Uber accident settlement guide](/blogs/uber-accident-settlement-offer-california) explains how to check which claim it would close."
  },
  "how-long-car-accident-settlement-takes-california": {
    "heading": "After the offer is accepted: release, disbursement and net payment",
    "target": "uber-accident-settlement-offer-california",
    "paragraph": "For a rideshare claim, use the [Uber settlement checklist](/blogs/uber-accident-settlement-offer-california) to compare the trip details, the identity of the carrier and the scope of the release before an agreement."
  },
  "medical-liens-california-injury-settlements": {
    "heading": "5. Are liens negotiable?",
    "target": "uber-accident-settlement-offer-california",
    "paragraph": "If a rideshare insurer has made an offer, the [Uber settlement worksheet](/blogs/uber-accident-settlement-offer-california) helps put medical balances and outstanding treatment beside the proposed payment."
  },
  "prove-lost-wages-after-car-accident-california": {
    "heading": "What you need to show when you miss work",
    "target": "uber-accident-settlement-offer-california",
    "paragraph": "If a rideshare carrier has already made an offer, use your payroll records with the [Uber settlement checklist](/blogs/uber-accident-settlement-offer-california) to see whether the written amount accounts for the time you missed."
  },
  "car-accidents-what-is-a-skid-and-how-can-you-avoid-them": {
    "heading": "What different skids feel like",
    "target": "hydroplaning-accident-fault-california",
    "paragraph": "If the skid ended in a collision, our [California hydroplaning fault guide](/blogs/hydroplaning-accident-fault-california) explains how to preserve road, tire and dashcam evidence."
  },
  "california-basic-speed-law-driving-too-fast-for-conditions": {
    "heading": "Rain, glare and the road around the next bend",
    "target": "hydroplaning-accident-fault-california",
    "paragraph": "For a wet-road crash with a loss of traction, use the [hydroplaning fault guide](/blogs/hydroplaning-accident-fault-california) to connect the conditions, speed and collision sequence to specific records."
  },
  "california-rear-end-collision-fault-evidence": {
    "heading": "What California’s following-distance rule asks",
    "target": "hydroplaning-accident-fault-california",
    "paragraph": "If the first car had already skidded before it was struck, the [hydroplaning crash guide](/blogs/hydroplaning-accident-fault-california) shows how to document the skid and later impact as separate events."
  },
  "california-comparative-fault-personal-injury": {
    "heading": "The evidence that moves it",
    "target": "hydroplaning-accident-fault-california",
    "paragraph": "For a crash on a wet road, see [how to document fault after hydroplaning](/blogs/hydroplaning-accident-fault-california) for evidence about what each driver could see and how much time they had to respond."
  },
  "correct-inaccurate-car-accident-police-report-california": {
    "heading": "Obtain the report from the agency that prepared it",
    "target": "hydroplaning-accident-fault-california",
    "paragraph": "If a report describes a wet-road crash without pinpointing where the car lost traction, the [hydroplaning guide](/blogs/hydroplaning-accident-fault-california) lists records that may clarify the location and sequence."
  },
  "car-insurance-claim-without-police-report-california": {
    "heading": "Give the insurer a record it can actually use",
    "target": "hydroplaning-accident-fault-california",
    "paragraph": "After a wet-road collision, see the [hydroplaning evidence checklist](/blogs/hydroplaning-accident-fault-california) for records you can collect even while the report is pending."
  },
  "california-defective-product-injury-claims": {
    "heading": "Is it worth reporting an incident if there is no recall?",
    "target": "recalled-car-part-caused-crash-california",
    "paragraph": "If the suspected defect involves a car or tire, our [vehicle recall crash guide](/blogs/recalled-car-part-caused-crash-california) explains how to match recall records to the vehicle and preserve the part."
  },
  "what-happens-when-car-is-totaled-california": {
    "heading": "How to check the valuation line by line",
    "target": "recalled-car-part-caused-crash-california",
    "paragraph": "If you suspect a recalled part contributed to the crash, consult the [vehicle recall evidence guide](/blogs/recalled-car-part-caused-crash-california) before a salvage transfer changes access to the car."
  },
  "california-suv-rollover-accident": {
    "heading": "If you suspect a tire problem, what should you document?",
    "target": "recalled-car-part-caused-crash-california",
    "paragraph": "The [recalled-part crash guide](/blogs/recalled-car-part-caused-crash-california) covers equipment lookup, markings and prior repairs if a tire or another component may have failed."
  },
  "the-safest-cars-to-drive-in-the-us": {
    "heading": "What safety ratings tell you",
    "target": "recalled-car-part-caused-crash-california",
    "paragraph": "To check a specific car after a crash, use the VIN and service-history steps in our [recalled vehicle part guide](/blogs/recalled-car-part-caused-crash-california)."
  },
  "elements-of-negligence-california": {
    "heading": "Causation connects the conduct to the injury",
    "target": "recalled-car-part-caused-crash-california",
    "paragraph": "A [crash involving a recalled vehicle part](/blogs/recalled-car-part-caused-crash-california) shows why the recall record, crash sequence and condition of the part each answer a different question."
  },
  "release-of-all-claims-california-car-accident": {
    "heading": "California guidance from Buena Park Injury Lawyer",
    "target": "uber-accident-settlement-offer-california",
    "paragraph": "If the offer follows a rideshare crash, check whether the trip receipt, claim number and release match using the [California Uber settlement offer guide](/blogs/uber-accident-settlement-offer-california)."
  }
};

const vehicleClaimArticleLinks: typeof contextualArticleLinks = {
  "california-uninsured-driver-hit-and-run-injury-claims": {
    "heading": "What California uninsured and underinsured motorist coverage does",
    "target": "uninsured-motorist-arbitration-california",
    "paragraph": "If your own insurer and you disagree about fault or damages, see the [California uninsured motorist arbitration guide](/blogs/uninsured-motorist-arbitration-california) for the records and dates to keep."
  },
  "car-insurance-claim-denied-california": {
    "heading": "Start with the decision the insurer actually made",
    "target": "uninsured-motorist-arbitration-california",
    "paragraph": "For an uninsured motorist claim, a policy denial and a disagreement about damages can raise different issues. Our [uninsured motorist arbitration guide](/blogs/uninsured-motorist-arbitration-california) explains how to distinguish them."
  },
  "california-personal-injury-deadlines": {
    "heading": "The general rule",
    "target": "uninsured-motorist-arbitration-california",
    "paragraph": "If your claim is against your own insurer for uninsured motorist benefits, check the [California arbitration guide](/blogs/uninsured-motorist-arbitration-california) before assuming the ordinary lawsuit deadline answers every timing question."
  },
  "how-long-car-accident-settlement-takes-california": {
    "heading": "Coverage limits and uninsured drivers can change the path",
    "target": "uninsured-motorist-arbitration-california",
    "paragraph": "If an uninsured motorist claim is stalled over fault or damages, the [arbitration guide](/blogs/uninsured-motorist-arbitration-california) explains how to organize the policy, demand and insurer correspondence."
  },
  "california-proposition-213-uninsured-car-accident": {
    "heading": "What to put in the claim file even if coverage is disputed",
    "target": "uninsured-motorist-arbitration-california",
    "paragraph": "If your own policy may provide uninsured motorist benefits, see [what to document before an arbitration demand](/blogs/uninsured-motorist-arbitration-california)."
  },
  "what-is-impaired-driving-in-california": {
    "heading": "After a crash, separate what you saw from what you suspect",
    "target": "injury-claim-drunk-driver-crash-california",
    "paragraph": "If another driver is suspected of impairment, the [California drunk-driving injury claim guide](/blogs/injury-claim-drunk-driver-crash-california) explains how to track the investigation separately from the insurance claim."
  },
  "what-to-do-after-a-car-accident-in-california": {
    "heading": "Know which evidence has a clock on it",
    "target": "injury-claim-drunk-driver-crash-california",
    "paragraph": "If impairment may have contributed to the collision, use the [drunk-driving injury guide](/blogs/injury-claim-drunk-driver-crash-california) to track the agency’s incident number, witness evidence and claim deadlines."
  },
  "california-comparative-fault-personal-injury": {
    "heading": "The evidence that moves it",
    "target": "injury-claim-drunk-driver-crash-california",
    "paragraph": "When impaired driving is suspected, our [guide to injury claims after a drunk-driving crash](/blogs/injury-claim-drunk-driver-crash-california) explains which crash records can help establish the sequence of events."
  },
  "elements-of-negligence-california": {
    "heading": "Causation connects the conduct to the injury",
    "target": "injury-claim-drunk-driver-crash-california",
    "paragraph": "The [drunk-driving crash guide](/blogs/injury-claim-drunk-driver-crash-california) shows why an investigation into impairment and the evidence that connects the collision to your injuries serve different purposes."
  },
  "california-rear-end-collision-fault-evidence": {
    "heading": "Which evidence should you collect first?",
    "target": "injury-claim-drunk-driver-crash-california",
    "paragraph": "If you suspect the following driver was impaired, our [drunk-driving claim guide](/blogs/injury-claim-drunk-driver-crash-california) identifies records that can support a separate investigation into impairment."
  },
  "california-truck-accident-guide": {
    "heading": "Who Is at Fault for Truck Accidents?",
    "target": "company-vehicle-crash-california-who-pays",
    "paragraph": "If the driver was working, our [California company-vehicle crash guide](/blogs/company-vehicle-crash-california-who-pays) explains how to identify the employer, vehicle owner and purpose of the trip."
  },
  "truck-accident-evidence-eld-records-california": {
    "heading": "Hours-of-service records are only one part of the company file",
    "target": "company-vehicle-crash-california-who-pays",
    "paragraph": "Dispatch and route records can show what work a driver was assigned. See [how those records fit into a company-vehicle claim](/blogs/company-vehicle-crash-california-who-pays)."
  },
  "does-car-insurance-follow-the-car-or-driver-california": {
    "heading": "Start with the car, then ask about the driver",
    "target": "company-vehicle-crash-california-who-pays",
    "paragraph": "If the driver was using a company vehicle, the [company-vehicle crash guide](/blogs/company-vehicle-crash-california-who-pays) explains how ownership, permission and the purpose of the trip can affect the claim."
  },
  "third-party-car-insurance-claim-california": {
    "heading": "Open the claim with the facts you have",
    "target": "company-vehicle-crash-california-who-pays",
    "paragraph": "If a company vehicle was involved, the [California company-vehicle guide](/blogs/company-vehicle-crash-california-who-pays) lists details that can help the adjuster identify the right operator and carrier."
  }
};

const injuryEvidenceArticleLinks: typeof contextualArticleLinks = {
  "california-personal-injury-deadlines": {
    "heading": "Government claims run on months, not years",
    "target": "california-city-road-hazard-crash-claim",
    "paragraph": "If a pothole or missing sign contributed to the crash, see [how to identify the public entity responsible for the road](/blogs/california-city-road-hazard-crash-claim) and track when it received your claim."
  },
  "elements-of-negligence-california": {
    "heading": "Duty of care starts with who controlled the risk",
    "target": "california-city-road-hazard-crash-claim",
    "paragraph": "A damaged roadway raises a separate question about public property. See [what evidence can show a city knew about a road hazard](/blogs/california-city-road-hazard-crash-claim)."
  },
  "hydroplaning-accident-fault-california": {
    "heading": "If water keeps pooling in the same location",
    "target": "california-city-road-hazard-crash-claim",
    "paragraph": "Earlier drainage complaints may help establish when the agency learned about the flooding. See [how to document a dangerous road condition](/blogs/california-city-road-hazard-crash-claim)."
  },
  "caltrans-quickmap-work-zone-lane-closures": {
    "heading": "If a crash happens near the work zone",
    "target": "california-city-road-hazard-crash-claim",
    "paragraph": "If temporary markings directed you into an unsafe lane, the [California road hazard claim guide](/blogs/california-city-road-hazard-crash-claim) explains how to trace responsibility for that stretch of road."
  },
  "california-comparative-fault-personal-injury": {
    "heading": "What that looks like in practice",
    "target": "elements-of-negligence-california",
    "paragraph": "Before assigning a percentage of fault, look at [which evidence supports each element of negligence](/blogs/elements-of-negligence-california)."
  },
  "california-rear-end-collision-fault-evidence": {
    "heading": "If you were the middle car in a chain reaction",
    "target": "elements-of-negligence-california",
    "paragraph": "If the drivers disagree about which impact caused your injury, see [how to connect a driver’s actions to the harm you suffered](/blogs/elements-of-negligence-california)."
  },
  "how-long-car-accident-settlement-takes-california": {
    "heading": "The short answer: there is no California settlement countdown",
    "target": "california-personal-injury-deadlines",
    "paragraph": "While the adjuster reviews your claim, check [California’s deadline for filing an injury lawsuit](/blogs/california-personal-injury-deadlines) against the date of the crash."
  },
  "car-insurance-claim-without-police-report-california": {
    "heading": "Three records serve three different purposes",
    "target": "california-personal-injury-deadlines",
    "paragraph": "If the police report is still pending, track [the deadlines for an injury claim](/blogs/california-personal-injury-deadlines) alongside your insurance and DMV paperwork."
  },
  "unsafe-lane-change-accident-fault-california": {
    "heading": "Draw the road before drawing conclusions",
    "target": "california-city-road-hazard-crash-claim",
    "paragraph": "If a driver swerved around a pothole, mark its position on the diagram. See [what to document before the road is repaired](/blogs/california-city-road-hazard-crash-claim)."
  }
};

const insuranceClaimLinks: typeof contextualArticleLinks = {
  "california-comparative-fault-personal-injury": {
    "heading": "The adjuster's number is an opening position",
    "target": "third-party-car-insurance-claim-california",
    "paragraph": "If a fault dispute is delaying repairs, [compare filing with your insurer and the other driver’s carrier](/blogs/third-party-car-insurance-claim-california) before storage charges build up."
  },
  "what-is-subrogation-car-insurance-california": {
    "heading": "Why a claim may take time",
    "target": "what-to-do-if-someone-hits-your-parked-car-california",
    "paragraph": "If another driver damaged your parked car and left, [save the camera footage and witness details](/blogs/what-to-do-if-someone-hits-your-parked-car-california) that may help identify who was involved."
  },
  "california-uninsured-driver-hit-and-run-injury-claims": {
    "heading": "Police reports, DMV reporting and time-sensitive video",
    "target": "car-insurance-claim-without-police-report-california",
    "paragraph": "If the agency gave you only a dispatch number, see [what evidence to send while you wait for a written report](/blogs/car-insurance-claim-without-police-report-california)."
  },
  "what-is-an-insurance-adjuster-car-accident": {
    "heading": "A practical example of one crash and two files",
    "target": "third-party-car-insurance-claim-california",
    "paragraph": "If both companies assign an adjuster, [compare what each insurer can pay](/blogs/third-party-car-insurance-claim-california) before authorizing repairs."
  },
  "car-insurance-deductible-after-accident-california": {
    "heading": "Which deductibles are relevant after a crash?",
    "target": "what-to-do-if-someone-hits-your-parked-car-california",
    "paragraph": "If you found damage after returning to your car, see [what to save when a driver hits a parked vehicle and leaves](/blogs/what-to-do-if-someone-hits-your-parked-car-california)."
  },
  "what-happens-when-car-is-totaled-california": {
    "heading": "How to check the valuation line by line",
    "target": "car-insurance-claim-without-police-report-california",
    "paragraph": "If the adjuster is still waiting for a collision report, see [which records you can send while the report is pending](/blogs/car-insurance-claim-without-police-report-california)."
  },
  "rental-car-reimbursement-after-accident-california": {
    "heading": "What happens when repairs take longer?",
    "target": "what-to-do-if-someone-hits-your-parked-car-california",
    "paragraph": "If your rental was struck while parked, [document the parking space and nearby cameras](/blogs/what-to-do-if-someone-hits-your-parked-car-california) before returning it to the rental company."
  },
  "california-rear-end-collision-fault-evidence": {
    "heading": "If you were stopped at a red light or in traffic",
    "target": "car-insurance-claim-without-police-report-california",
    "paragraph": "If no officer came to the intersection, see [how to give the insurer a record of the crash without a police report](/blogs/car-insurance-claim-without-police-report-california)."
  },
  "correct-inaccurate-car-accident-police-report-california": {
    "heading": "Keep the insurer and other records updated separately",
    "target": "third-party-car-insurance-claim-california",
    "paragraph": "When both insurers have a file, [identify which adjuster is handling each part of the claim](/blogs/third-party-car-insurance-claim-california) and send the correction with the matching claim number."
  }
};

const coverageGuideLinks: typeof contextualArticleLinks = {
  "car-insurance-claim-without-police-report-california": {
    "heading": "What to send when there is no report",
    "target": "minor-car-accident-california",
    "paragraph": "When both cars look fine, use this [minor crash checklist](/blogs/minor-car-accident-california) to record the contact points and track any damage the shop discovers later."
  },
  "what-to-do-if-someone-hits-your-parked-car-california": {
    "heading": "What to do before leaving the parking spot",
    "target": "minor-car-accident-california",
    "paragraph": "If the first estimate only covers paint, see [how a revised bumper estimate can affect DMV reporting](/blogs/minor-car-accident-california) before closing the repair file."
  },
  "notify-the-california-dmv-about-an-accident": {
    "heading": "When California Requires an SR-1",
    "target": "minor-car-accident-california",
    "paragraph": "See a [worked example of a fender bender](/blogs/minor-car-accident-california) where a second estimate takes the repair bill above $1,000."
  },
  "third-party-car-insurance-claim-california": {
    "heading": "Decide what needs attention first",
    "target": "excluded-driver-car-insurance-california",
    "paragraph": "If the carrier says the driver was excluded, ask for the [named driver exclusion and its effective date](/blogs/excluded-driver-car-insurance-california) before assuming the owner’s permission settles the issue."
  },
  "does-car-insurance-follow-the-car-or-driver-california": {
    "heading": "What permissive use means in practice",
    "target": "excluded-driver-car-insurance-california",
    "paragraph": "When an adjuster says a family member was removed, check [how a named exclusion differs from an unlisted driver](/blogs/excluded-driver-car-insurance-california) against the policy for the crash date."
  },
  "car-insurance-claim-denied-california": {
    "heading": "Match the response to the reason given",
    "target": "excluded-driver-car-insurance-california",
    "paragraph": "For a denial involving a borrowed car, use this [sample request for the driver exclusion](/blogs/excluded-driver-car-insurance-california) to ask which agreement the carrier applied."
  },
  "what-is-auto-liability-insurance-california": {
    "heading": "How the numbers work in a multi-person crash",
    "target": "bodily-injury-liability-limits-california",
    "paragraph": "For a crash with several injured people, see [how three claims can share a $60,000 limit](/blogs/bodily-injury-liability-limits-california) even when two fall below the individual cap."
  },
  "medical-payments-coverage-medpay-california": {
    "heading": "A two-passenger example",
    "target": "bodily-injury-liability-limits-california",
    "paragraph": "If several passengers are waiting for payment, check [how the other driver’s injury limits work](/blogs/bodily-injury-liability-limits-california) before estimating how much of each bill remains."
  },
  "release-of-all-claims-california-car-accident": {
    "heading": "California guidance from Buena Park Injury Lawyer",
    "target": "bodily-injury-liability-limits-california",
    "paragraph": "Before signing a limits release, ask whether the offer reflects [one person’s limit or the amount left for the entire accident](/blogs/bodily-injury-liability-limits-california)."
  },
  "california-rear-end-collision-fault-evidence": {
    "heading": "What California’s following-distance rule asks",
    "target": "minor-car-accident-california",
    "paragraph": "If the bump left no obvious mark, see [what to photograph after a minor collision](/blogs/minor-car-accident-california) before the cars are repaired."
  },
  "company-vehicle-crash-california-who-pays": {
    "heading": "Identify the driver, employer and vehicle owner",
    "target": "excluded-driver-car-insurance-california",
    "paragraph": "If the insurer says an employee was excluded, check [which document names the driver](/blogs/excluded-driver-car-insurance-california) and when it took effect."
  },
  "medical-liens-california-injury-settlements": {
    "heading": "Practical guide from Buena Park Injury Lawyer",
    "target": "bodily-injury-liability-limits-california",
    "paragraph": "When several people were injured, check [how much liability coverage they share](/blogs/bodily-injury-liability-limits-california) before comparing the offer with your outstanding bills."
  }
};

const claimDecisionLinks: typeof contextualArticleLinks = {
  "bodily-injury-liability-limits-california": {
    "heading": "What to ask before accepting a limits offer",
    "paragraph": "Compare [three California UIM payment examples](/blogs/underinsured-motorist-settlement-calculation-california) to see how the same liability check can leave different amounts unpaid.",
    "target": "underinsured-motorist-settlement-calculation-california"
  },
  "california-uninsured-driver-hit-and-run-injury-claims": {
    "heading": "When the other driver is identified but carries too little insurance",
    "paragraph": "Use the [underinsured motorist settlement calculation](/blogs/underinsured-motorist-settlement-calculation-california) to compare the applicable limits with the amount already paid to you.",
    "target": "underinsured-motorist-settlement-calculation-california"
  },
  "car-insurance-claim-denied-california": {
    "heading": "Match the response to the reason given",
    "paragraph": "When the letter cites a license problem, [check whether the driver had permission to borrow the car](/blogs/unlicensed-driver-hit-my-car-california) and ask which policy provision the carrier applied.",
    "target": "unlicensed-driver-hit-my-car-california"
  },
  "car-insurance-deductible-after-accident-california": {
    "heading": "Which deductibles are relevant after a crash?",
    "paragraph": "Keeping a totaled car can reduce the check again. Compare [the salvage deduction and the cost of rebuilding](/blogs/can-you-drive-a-salvage-car-california) separately from the collision deductible.",
    "target": "can-you-drive-a-salvage-car-california"
  },
  "diminished-value-claim-california": {
    "heading": "What diminished value means",
    "paragraph": "If the insurer instead declared a total loss and you kept the vehicle, [check the salvage paperwork and rebuilding costs](/blogs/can-you-drive-a-salvage-car-california) before comparing resale prices.",
    "target": "can-you-drive-a-salvage-car-california"
  },
  "does-car-insurance-follow-the-car-or-driver-california": {
    "heading": "What permissive use means in practice",
    "paragraph": "If the borrower couldn’t produce a valid license, here’s [what to ask the owner’s insurer after a crash with an unlicensed driver](/blogs/unlicensed-driver-hit-my-car-california).",
    "target": "unlicensed-driver-hit-my-car-california"
  },
  "excluded-driver-car-insurance-california": {
    "heading": "Is an unlisted driver the same as an excluded driver?",
    "paragraph": "If the adjuster mentions an expired license, check [how an unlicensed driver’s status affects the claim](/blogs/unlicensed-driver-hit-my-car-california) before assuming a named exclusion applies.",
    "target": "unlicensed-driver-hit-my-car-california"
  },
  "insurance-how-does-gap-insurance-work": {
    "heading": "What to do after a total loss or theft",
    "paragraph": "If the adjuster offers a smaller check so you can keep the vehicle, [compare the cost of retaining salvage](/blogs/can-you-drive-a-salvage-car-california) before agreeing to the deduction.",
    "target": "can-you-drive-a-salvage-car-california"
  },
  "minor-car-accident-california": {
    "heading": "Should you use your own insurance?",
    "paragraph": "If the person behind the wheel handed you a relative’s insurance card, use these [questions about the driver, owner and insurance policy](/blogs/unlicensed-driver-hit-my-car-california).",
    "target": "unlicensed-driver-hit-my-car-california"
  },
  "recalled-car-part-caused-crash-california": {
    "heading": "What to save before towing, repairs or a total-loss transfer",
    "paragraph": "If the insurer proposes an auction while a part still needs inspection, [compare the options for preserving a totaled vehicle](/blogs/can-you-drive-a-salvage-car-california) before agreeing to the transfer.",
    "target": "can-you-drive-a-salvage-car-california"
  },
  "release-of-all-claims-california-car-accident": {
    "heading": "California guidance from Buena Park Injury Lawyer",
    "paragraph": "If you expect to claim underinsured motorist benefits, check [what your UIM insurer needs as proof of payment](/blogs/underinsured-motorist-settlement-calculation-california) before accepting less than the available liability limit.",
    "target": "underinsured-motorist-settlement-calculation-california"
  },
  "rental-car-reimbursement-after-accident-california": {
    "heading": "What changes if the car is totaled?",
    "paragraph": "If you plan to keep the car, allow time for [revived salvage inspections and registration](/blogs/can-you-drive-a-salvage-car-california) when estimating your transportation expenses.",
    "target": "can-you-drive-a-salvage-car-california"
  },
  "third-party-car-insurance-claim-california": {
    "heading": "Open the claim with the facts you have",
    "paragraph": "If the driver showed you an insurance card in someone else’s name and couldn’t produce a license, [check which driver and vehicle the insurer is investigating](/blogs/unlicensed-driver-hit-my-car-california).",
    "target": "unlicensed-driver-hit-my-car-california"
  },
  "uninsured-motorist-arbitration-california": {
    "heading": "Handle low limits and disputed injuries",
    "paragraph": "Before disputing the insurer’s calculation, check [how a liability payment affects the UIM ceiling](/blogs/underinsured-motorist-settlement-calculation-california) and ask which payments the insurer credited.",
    "target": "underinsured-motorist-settlement-calculation-california"
  },
  "what-happens-if-you-drive-without-a-license-california": {
    "heading": "When Driving Without a License Becomes a Bigger Problem",
    "paragraph": "If the other driver was the one without a license, [check whose insurance might cover the crash](/blogs/unlicensed-driver-hit-my-car-california) before relying on the name printed on the insurance card.",
    "target": "unlicensed-driver-hit-my-car-california"
  },
  "what-happens-when-car-is-totaled-california": {
    "heading": "What happens to the car, the rental, and the title?",
    "paragraph": "If you’re considering keeping the vehicle, compare [California salvage registration requirements and rebuilding costs](/blogs/can-you-drive-a-salvage-car-california) with the payment for surrendering it.",
    "target": "can-you-drive-a-salvage-car-california"
  },
  "what-is-auto-liability-insurance-california": {
    "heading": "What to check before accepting a policy-limits offer",
    "paragraph": "If the offer falls short of your documented losses, [compare the liability payment with your own underinsured motorist limit](/blogs/underinsured-motorist-settlement-calculation-california) before signing.",
    "target": "underinsured-motorist-settlement-calculation-california"
  },
  "what-is-subrogation-car-insurance-california": {
    "heading": "Keep the property and injury recovery files separate",
    "paragraph": "If the other driver paid the liability limit, [work through the UIM payment calculation](/blogs/underinsured-motorist-settlement-calculation-california) before comparing that amount with a health plan’s reimbursement request.",
    "target": "underinsured-motorist-settlement-calculation-california"
  }
};

const contextualOnlyArticles = new Set(Object.values(contextualArticleLinks).map(({ target }) => target));

const claimGuidanceSections: Record<string, "steps" | "questions" | "note"> = {
  "How to file a personal injury claim in California": "steps",
  "Is this a workers' compensation claim or a personal injury claim?": "note",
  "Do I need to report an accident to DMV if insurance is handling it?": "note",
  "Preserve what happened before the skid, not only the final damage": "note",
  "Questions about estimating a California personal injury claim": "questions",
  "Questions about building and filing a crash claim": "questions",
};

type ArticleSupport = {
  relatedHref: string;
  relatedLabel: string;
  relatedBody: string;
  sources: Array<{ label: string; href: string }>;
};

const articleSupport: Record<string, ArticleSupport> = {
  "how-long-car-accident-settlement-takes-california": {
    relatedHref: "/practice-areas/car-accidents",
    relatedLabel: "Buena Park car accident lawyer",
    relatedBody: "Learn how responsibility, insurer coverage, medical documentation and evidence preservation fit into an accident claim.",
    sources: [
      { label: "California Department of Insurance · So You've Had an Accident, What's Next?", href: "https://www.insurance.ca.gov/01-consumers/105-type/95-guides/01-auto/hadaccident.cfm" },
      { label: "California Department of Insurance · Fair Claims Settlement Practices Regulations", href: "https://www.insurance.ca.gov/01-consumers/130-laws-regs-hearings/05-CCR/fair-claims-regs.cfm" },
      { label: "California Courts · Personal injury claims, evidence and damages", href: "https://selfhelp.courts.ca.gov/civil-lawsuit/personal-injury" },
      { label: "California Courts · Steps to sue someone", href: "https://selfhelp.courts.ca.gov/fil/node/1531" },
      { label: "California Courts · Discovery in civil cases", href: "https://www.selfhelp.courts.ca.gov/discovery-civil" },
      { label: "California Courts · Government claim deadlines", href: "https://selfhelp.courts.ca.gov/civil-lawsuit/government-claim" },
      { label: "California DMV · Report of Traffic Accident (SR-1)", href: "https://www.dmv.ca.gov/portal/dmv-virtual-office/accident-reporting/" },
      { label: "California DHCS · Personal Injury Program", href: "https://www.dhcs.ca.gov/services/personal-injury-program/" },
      { label: "California DHCS · Medi-Cal injury lien process", href: "https://www.dhcs.ca.gov/services/the-personal-injury-lien-process/" },
    ],
  },
  "traumatic-brain-injury-evidence-after-california-accident": {
    relatedHref: "/practice-areas/serious-injuries",
    relatedLabel: "Brain and catastrophic injury claims in Buena Park",
    relatedBody: "Understand how serious-injury claims address the underlying accident, medical evaluation, future care and long-term function.",
    sources: [
      { label: "CDC · Mild TBI: symptoms and emergency danger signs", href: "https://www.cdc.gov/traumatic-brain-injury/signs-symptoms/index.html" },
      { label: "CDC · Diagnosis and evaluation of mild TBI", href: "https://www.cdc.gov/traumatic-brain-injury/about/index.html" },
      { label: "CDC · Recovery from moderate or severe TBI", href: "https://www.cdc.gov/traumatic-brain-injury/response/moderate-severe-tbi.html" },
      { label: "California Courts · Personal injury and evidence", href: "https://selfhelp.courts.ca.gov/civil-lawsuit/personal-injury" },
      { label: "California Courts · Statutes of limitations", href: "https://selfhelp.courts.ca.gov/civil-lawsuit/statute-limitations" },
    ],
  },
  "california-bicycle-accident-evidence-and-insurance": {
    relatedHref: "/practice-areas",
    relatedLabel: "Explore Buena Park injury practice areas",
    relatedBody: "Review the practice areas actually offered by the firm. Bicycle claims require separate confirmation before this draft can be published.",
    sources: [
      { label: "California Vehicle Code · Bicycle operating rules (sections 21200–21214.7)", href: "https://leginfo.legislature.ca.gov/faces/codes_displayText.xhtml?article=4.&chapter=1.&division=11.&lawCode=VEH" },
      { label: "Caltrans · Codes and bicycle road-use laws", href: "https://dot.ca.gov/programs/local-assistance/fed-and-state-programs/bike-program/codes-laws-and-regulations" },
      { label: "CHP · Request a traffic crash report", href: "https://www.chp.ca.gov/traffic/request-a-crash-report/" },
      { label: "California DMV · SR-1 reporting requirements", href: "https://www.dmv.ca.gov/portal/dmv-virtual-office/accident-reporting/" },
      { label: "California Courts · Personal injury cases", href: "https://selfhelp.courts.ca.gov/civil-lawsuit/personal-injury" },
    ],
  },
  "california-uninsured-driver-hit-and-run-injury-claims": {
    relatedHref: "/practice-areas/car-accidents",
    relatedLabel: "Buena Park car accident claims",
    relatedBody: "Explore how collision evidence, disputed fault, uninsured drivers and possible injury compensation are considered.",
    sources: [
      { label: "California Department of Insurance · Automobile insurance and UM/UIM coverage", href: "https://www.insurance.ca.gov/01-consumers/105-type/95-guides/01-auto/auto101.cfm" },
      { label: "California Department of Insurance · After an accident", href: "https://www.insurance.ca.gov/01-consumers/105-type/95-guides/01-auto/hadaccident.cfm" },
      { label: "California DMV · SR-1 reporting requirements", href: "https://www.dmv.ca.gov/portal/dmv-virtual-office/accident-reporting/" },
      { label: "California Courts · Personal injury lawsuits", href: "https://selfhelp.courts.ca.gov/civil-lawsuit/personal-injury" },
      { label: "California Courts · Statutes of limitations", href: "https://selfhelp.courts.ca.gov/civil-lawsuit/statute-limitations" },
    ],
  },
  "what-to-do-after-a-car-accident-in-california": {
    relatedHref: "/practice-areas/car-accidents",
    relatedLabel: "Buena Park car accident lawyers",
    relatedBody: "See the evidence, insurance, damages, deadlines, and common questions that can matter in a California car-accident claim.",
    sources: [
      { label: "California DMV · SR-1 collision reporting requirements", href: "https://www.dmv.ca.gov/portal/dmv-virtual-office/accident-reporting/" },
      { label: "California DMV · Financial responsibility and collision reporting", href: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/financial-responsibility-insurance-requirements-and-collisions/" },
      { label: "California Department of Insurance · Automobile coverage and limits", href: "https://www.insurance.ca.gov/01-consumers/105-type/95-guides/01-auto/auto101.cfm" },
      { label: "California Courts · Personal injury cases", href: "https://selfhelp.courts.ca.gov/civil-lawsuit/personal-injury" },
      { label: "California Courts · Statutes of limitations", href: "https://selfhelp.courts.ca.gov/civil-lawsuit/statute-limitations" },
      { label: "California Courts · Government claims and deadlines", href: "https://selfhelp.courts.ca.gov/civil-lawsuit/government-claim" },
    ],
  },
  "california-comparative-fault-personal-injury": {
    relatedHref: "/practice-areas/car-accidents",
    relatedLabel: "Car accident claims and disputed fault",
    relatedBody: "See how fault evidence, insurance, medical losses, and comparative-responsibility questions fit into a broader accident claim.",
    sources: [
      { label: "Judicial Council · 2026 CACI No. 405 (comparative fault) and No. 406 (apportionment)", href: "https://courts.ca.gov/system/files/file/judicial_council_of_california_civil_jury_instructions_2026.pdf" },
      { label: "California Courts · Personal injury lawsuits", href: "https://selfhelp.courts.ca.gov/civil-lawsuit/personal-injury" },
      { label: "California Courts · Public-entity claim deadlines", href: "https://selfhelp.courts.ca.gov/civil-lawsuit/government-claim" },
    ],
  },
  "california-personal-injury-deadlines": {
    relatedHref: "/practice-areas",
    relatedLabel: "Personal injury practice areas",
    relatedBody: "Different accidents raise different evidence and insurance issues. Start with the guide that matches the type of claim you are dealing with.",
    sources: [
      { label: "California Courts · Statutes of limitations (injury and property)", href: "https://selfhelp.courts.ca.gov/civil-lawsuit/statute-limitations" },
      { label: "California Courts · Government claim presentation and rejection deadlines", href: "https://selfhelp.courts.ca.gov/civil-lawsuit/government-claim" },
      { label: "California Courts · Personal injury filing procedures", href: "https://selfhelp.courts.ca.gov/civil-lawsuit/personal-injury" },
    ],
  },
  "how-much-is-my-personal-injury-case-worth-california": {
    relatedHref: "/case-value-calculator",
    relatedLabel: "California case-value calculator",
    relatedBody: "Use the educational estimator to see how medical costs, wage loss, treatment, future losses, severity, and comparative fault can change a rough range.",
    sources: [
      { label: "Judicial Council · 2026 CACI 3903A medical expenses, 3903C lost earnings, 3903D earning capacity", href: "https://courts.ca.gov/system/files/file/judicial_council_of_california_civil_jury_instructions_2026.pdf" },
      { label: "California Department of Insurance · Automobile insurance and coverage limits", href: "https://www.insurance.ca.gov/01-consumers/105-type/95-guides/01-auto/auto101.cfm" },
      { label: "California Department of Insurance · 2025 standard auto minimums", href: "https://www.insurance.ca.gov/0400-news/0102-alerts/2025/New-Year-Means-New-Changes-for-Insurance.cfm" },
      { label: "California Courts · Personal injury evidence and process", href: "https://selfhelp.courts.ca.gov/civil-lawsuit/personal-injury" },
    ],
  },
  "truck-accident-evidence-eld-records-california": {
    relatedHref: "/practice-areas/truck-accidents",
    relatedLabel: "Buena Park truck accident lawyers",
    relatedBody: "See how commercial-driver records, carrier responsibility, insurance, serious injuries, and evidence preservation fit together in a truck claim.",
    sources: [
      { label: "FMCSA · What an ELD records and when", href: "https://www.fmcsa.dot.gov/hours-service/elds/eld-functions-faqs" },
      { label: "FMCSA · ELD records: six-month retention guidance", href: "https://www.fmcsa.dot.gov/hours-service/elds/how-long-must-motor-carrier-retain-electronic-logging-device-eld-record-duty" },
      { label: "FMCSA · Hours-of-service regulatory overview", href: "https://www.fmcsa.dot.gov/regulations/hours-service/summary-hours-service-regulations" },
      { label: "FMCSA · Inspection and maintenance record retention", href: "https://csa.fmcsa.dot.gov/SafetyPlanner/MyFiles/SubSections.aspx?ch=22&eta=118133&sec=65&sub=147" },
      { label: "California Courts · Personal injury evidence and damages", href: "https://selfhelp.courts.ca.gov/civil-lawsuit/personal-injury" },
    ],
  },
  "uber-lyft-accident-insurance-california": {
    relatedHref: "/practice-areas/rideshare-accidents",
    relatedLabel: "Buena Park Uber & Lyft accident lawyers",
    relatedBody: "See why app status, trip records, overlapping insurance, and ordinary collision evidence all matter in a rideshare injury claim.",
    sources: [
      { label: "CPUC · Rideshare insurance requirements for Periods 1, 2 and 3", href: "https://www.cpuc.ca.gov/regulatory-services/licensing/transportation-licensing-and-analysis-branch/transportation-network-companies/tnc-insurance-requirements" },
      { label: "CPUC · Regulation and oversight of transportation network companies", href: "https://www.cpuc.ca.gov/tncinfo/" },
      { label: "California Department of Insurance · General auto and UM/UIM insurance", href: "https://www.insurance.ca.gov/01-consumers/105-type/95-guides/01-auto/auto101.cfm" },
      { label: "California Courts · Personal injury lawsuits", href: "https://selfhelp.courts.ca.gov/civil-lawsuit/personal-injury" },
      { label: "California Courts · Government-claim deadlines", href: "https://selfhelp.courts.ca.gov/civil-lawsuit/government-claim" },
    ],
  },
};

const BlogDetail = () => {
  const { slug } = useParams();
  const basePost = slug ? getBlogBySlug(slug) : undefined;
  const post = basePost ? withEnglishSourceDepth(basePost) : undefined;
  const articleRef = useRef<HTMLElement | null>(null);
  const { scrollY } = useScroll();
  const { scrollYProgress } = useScroll({ target: articleRef, offset: ["start start", "end end"] });
  const imageY = useTransform(scrollY, [0, 1000], [0, 130]);
  const imageScale = useTransform(scrollY, [0, 1000], [1, 1.025]);

  if (!post) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center"><div className="editorial-serif text-4xl">Article not found.</div><Link to="/blogs" className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Back to insights</Link></div>
      </div>
    );
  }

  const rolloverGuide = getBlogBySlug("california-suv-rollover-accident");
  const related = contextualOnlyArticles.has(post.slug) ? undefined : (
    getBlogBySlug(nextGuideBySlug[post.slug])
    ?? blogPosts.find((item) => item.slug !== post.slug && !contextualOnlyArticles.has(item.slug) && item.category === post.category)
    ?? blogPosts.find((item) => item.slug !== post.slug && !contextualOnlyArticles.has(item.slug))
  );
  const support = articleSupport[post.slug];
  const publishedContextualLinks = [
    contextualArticleLinks[post.slug],
    californiaClaimArticleLinks[post.slug],
    nextAccidentArticleLinks[post.slug],
    vehicleClaimArticleLinks[post.slug],
    injuryEvidenceArticleLinks[post.slug],
    insuranceClaimLinks[post.slug],
    coverageGuideLinks[post.slug],
    claimDecisionLinks[post.slug],
  ]
    .filter((link) => link && getBlogBySlug(link.target));

  const skid = post.slug === "car-accidents-what-is-a-skid-and-how-can-you-avoid-them";
  const usedArt = new Set<string>();
  const sectionArt = post.sections.map((section, index) => {
    const photo = skid && skidSectionPhotos[section.heading];
    if (photo) return [photo.src, photo.alt] as [string, string];
    if (index === 1 || index === 7 || pageVisualAfter(`/blogs/${post.slug}`, index)) return;
    const art = guidanceArt(section.heading);
    if (!art || usedArt.has(art[0])) return;
    usedArt.add(art[0]);
    return art;
  });

  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <Navigation />
      <motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-[120] h-[2px] origin-left bg-[#8b7864]" style={{ scaleX: scrollYProgress }} />

      <article data-photo-guide={skid ? "skid" : undefined} ref={articleRef} className="legal-blog-article relative">
        {ARTICLE_READING_LAYOUT ? <ArticleHero post={post} locale="en" /> : (
        <header className="relative flex min-h-[460px] items-end overflow-hidden bg-[#17130f] text-[#f3eee5] md:sticky md:top-0 md:h-[66svh] md:min-h-[540px]">
          <motion.img {...responsiveImageProps(post.image)} src={post.image} alt={post.alt} style={{ y: imageY, scale: imageScale }} loading="eager" fetchPriority="high" decoding="async" className="absolute inset-0 h-[118%] w-full object-cover" />
          <div className="absolute inset-0 bg-[#17130f]/64" /><div className="absolute inset-0 bg-gradient-to-t from-[#17130f]/88 via-[#17130f]/10 to-[#17130f]/18" /><div className="hero-bottom-readability" />
          <div className="site-shell relative z-10 pb-9 pt-28 md:pb-16 md:pt-0">
            <Link to="/blogs" className="mb-7 inline-flex items-center gap-2 text-[12px] text-[#f3eee5]/62 transition-colors hover:text-[#f3eee5]"><ArrowLeft className="h-3.5 w-3.5" /> Back to journal</Link>
            <div className="max-w-[860px]">
              <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] text-[#f3eee5]/60"><span>{post.category}</span><span>·</span><span>{post.date}</span><span>·</span><span>{post.readingTime}</span></div>
              <PageBreadcrumb locale="en" title={post.title} /><h1 className="editorial-serif text-[clamp(2.85rem,4.8vw,5rem)] leading-[0.93] tracking-[-0.026em]">{post.title}</h1>
            </div>
          </div>
        </header>
        )}

        <div className="relative z-10 bg-background">
          <div className="site-shell py-14 md:py-18 lg:py-22">
            <div className={ARTICLE_READING_LAYOUT ? "article-reading-grid mx-auto grid gap-10" : "mx-auto grid max-w-[1080px] gap-10 lg:grid-cols-[210px_minmax(0,790px)] lg:gap-16 xl:gap-20"}>
              {ARTICLE_READING_LAYOUT ? <ArticleReadingSidebar post={post} locale="en" /> : (
              <aside className="hidden lg:block">
                <div className="sticky top-28 border-t border-foreground/14 pt-5">
                  <div className="text-[10px] uppercase tracking-[0.15em] text-foreground/38">Article</div>
                  <div className="mt-5 space-y-4 border-b border-foreground/10 pb-6 text-[12px] leading-5">
                    <div><div className="text-foreground/38">Practice</div><div className="mt-1 text-foreground/76">{post.category}</div></div>
                    <div><div className="text-foreground/38">Published</div><div className="mt-1 text-foreground/76">{post.date}</div></div>
                    {post.updatedAt !== post.publishedAt && <div><div className="text-foreground/38">Updated</div><div className="mt-1 text-foreground/76">{new Date(`${post.updatedAt}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</div></div>}
                    <div><div className="text-foreground/38">Publisher</div><div className="mt-1 text-foreground/76">Buena Park Injury Lawyer</div></div>
                    <div><div className="text-foreground/38">Reading time</div><div className="mt-1 text-foreground/76">{post.readingTime}</div></div>
                  </div>
                  <div className="pt-6">
                    <div className="mb-4 text-[10px] uppercase tracking-[0.15em] text-foreground/38">In this article</div>
                    <nav className="max-h-[calc(100dvh-19rem)] space-y-3 overflow-y-auto pr-2">{post.sections.map((section, index) => <a key={section.heading} href={`#article-section-${index + 1}`} className="group flex gap-3 text-[12px] leading-5 text-foreground/48 transition-colors hover:text-foreground"><span className="text-foreground/26">0{index + 1}</span><span>{section.heading}</span></a>)}</nav>
                  </div>
                </div>
              </aside>
              )}

              <div className="min-w-0">
                <div className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-foreground/12 pb-5 text-[12px] leading-5 text-foreground/65">
                  <span>Published by Buena Park Injury Lawyer</span>
                  <Link to="/attorney" className="font-medium text-foreground underline underline-offset-4">Meet attorney Howard Choi</Link>
                  <a href="https://apps.calbar.ca.gov/attorney/Licensee/Detail/284364" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Verify California State Bar No. 284364</a>
                </div>
                {!ARTICLE_READING_LAYOUT && (
                <details className="mb-8 border-y border-foreground/12 py-3 lg:hidden">
                  <summary className="cursor-pointer py-2 text-[15px] font-semibold text-foreground">Browse sections in this guide</summary>
                  <nav aria-label="Article sections" className="grid gap-2 pb-3 pt-4">
                    {post.sections.map((section, index) => (
                      <a key={section.heading} href={`#article-section-${index + 1}`} className="flex min-h-11 items-start gap-3 border-b border-foreground/10 px-1 py-2 text-[14px] leading-6 text-foreground/80">
                        <span className="w-7 shrink-0 tabular-nums text-foreground/45">{String(index + 1).padStart(2, "0")}</span>
                        <span>{section.heading}</span>
                      </a>
                    ))}
                  </nav>
                </details>
                )}
                <motion.div initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.68 }}>
                  <div className="mb-5 flex items-center gap-3 text-[11px] text-foreground/42 lg:hidden"><span>{post.category}</span><span>·</span><span>{post.readingTime}</span></div>
                  <ArticleParagraph className="article-introduction text-foreground/90" text={post.intro} />
                </motion.div>

                <ArticleOpeningLink slug={post.slug} locale="en" />

                {skid && <SkidComparison />}

                {post.slug === "how-long-car-accident-settlement-takes-california" && (
                  <section aria-labelledby="settlement-stages" className="mt-10 border-y border-foreground/15 py-8 md:mt-12 md:py-10">
                    <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
                      <h2 id="settlement-stages" className="editorial-serif text-[clamp(1.6rem,2.5vw,2.2rem)] leading-[1.14]">Six stages of a California settlement</h2>
                      <span className="text-[12px] text-foreground/55">Sequence, not promised durations</span>
                    </div>
                    <ol className="grid gap-px overflow-hidden rounded-[3px] border border-foreground/12 bg-foreground/10 sm:grid-cols-2 xl:grid-cols-3">
                      {([
                        ["01", "Protect evidence", "Care, reports, photos and witness details"],
                        ["02", "Confirm responsibility", "Fault, parties and insurance coverage"],
                        ["03", "Develop injury record", "Treatment, work loss and future needs"],
                        ["04", "Demand and negotiate", "Documented losses, offer and response"],
                        ["05", "Resolve disputes", "Negotiation, mediation or litigation"],
                        ["06", "Release and payment", "Written agreement, liens and net funds"],
                      ] as const).map(([step, label, note]) => (
                        <li key={step} className="min-h-[134px] bg-background p-5">
                          <span className="text-[12px] font-medium tabular-nums text-foreground/45">{step}</span>
                          <h3 className="mt-3 text-[16px] font-semibold leading-6 text-foreground">{label}</h3>
                          <p className="mt-2 text-[14px] leading-[1.55] text-foreground/70">{note}</p>
                        </li>
                      ))}
                    </ol>
                    <p className="mt-4 max-w-[650px] text-[13px] leading-6 text-foreground/60">The stages can overlap or repeat, and many claims resolve without litigation. There is no statewide timetable promising when an individual injury claim will settle.</p>
                  </section>
                )}

                {post.leadParagraphs.length > 0 && (
                  <div className="mt-8 max-w-[730px] space-y-5 text-[17px] leading-[1.75] text-foreground/84 md:text-[18px]">
                    {post.leadParagraphs.map((paragraph, index) => <ArticleParagraph key={index} text={paragraph} />)}
                  </div>
                )}

                <motion.blockquote id="article-key-takeaway" initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.62 }} className="my-10 border-l-4 border-[#987652] bg-[#f3efe8] px-5 py-7 text-[#302a25] sm:px-8 md:my-12 md:px-10 md:py-9">
                  <div className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#715538]">Key point</div>
                  <p className="article-key-point editorial-serif max-w-[680px]">“{post.takeaway}”</p>
                </motion.blockquote>

                <div className="border-t border-foreground/12">
                  {post.sections.map((section, index) => (
                    <motion.section id={`article-section-${index + 1}`} key={section.heading} initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: 0.62 }} className={claimGuidanceSections[section.heading] ? "article-guidance scroll-mt-28" : "scroll-mt-28 border-b border-foreground/10 py-10 last:border-b-0 md:py-12"}>

                      {sectionArt[index] && <SectionArt visual={sectionArt[index]} />}
                      <h2 className="editorial-serif max-w-[700px] text-[clamp(2.05rem,3vw,3.15rem)] leading-[0.98] tracking-[-0.022em] text-foreground">{section.heading}</h2>
                      {skid && section.heading === "Use the approach to a curve to set your margin" && <img src={post.image} alt={post.alt} width="1200" height="630" loading="lazy" className="my-6 w-full max-w-2xl" />}
                      <div className="article-reading-width mt-6 max-w-[730px] space-y-6 text-[17px] leading-[1.75] text-foreground/84 md:text-[18px]">
                        <ContentBlocks paragraphs={section.paragraphs} presentation={claimGuidanceSections[section.heading] === "steps" ? "steps" : claimGuidanceSections[section.heading] === "questions" ? "questions" : undefined} />
                        {publishedContextualLinks.filter((link) => link.heading === section.heading).map((link) => (
                          <ArticleParagraph key={link.target} text={link.paragraph} />
                        ))}
                        {rolloverGuide && post.slug === "california-personal-injury-deadlines" && section.heading === "Evidence has a deadline nobody writes down" && <ArticleParagraph text="If the tow yard has scheduled an auction, see [what to ask before releasing an SUV after a rollover](/blogs/california-suv-rollover-accident)." />}
                        {rolloverGuide && post.slug === "what-to-do-after-a-car-accident-in-california" && section.heading === "Photograph more than you think you need" && <ArticleParagraph text="If your SUV rolled over, see [what to photograph before the vehicle is moved](/blogs/california-suv-rollover-accident)." />}
                        {index === 1 && <ClaimVisualStory subject={post.slug} />}
                        {pageVisualAfter(`/blogs/${post.slug}`, index) && <TopicVisual pagePath={`/blogs/${post.slug}`} />}
                        {index === 7 && <ContentPhoto subject={post.slug} />}
                      </div>
                    </motion.section>
                  ))}
                </div>

                {support && (
                  <div className="mt-10 grid gap-5 md:grid-cols-2">
                    <div className="rounded-[3px] bg-[#e9e6e1] p-7 md:p-8">
                      <div className="text-[10px] uppercase tracking-[0.15em] text-foreground/38">Related legal help</div>
                      <h2 className="editorial-serif mt-5 text-[1.8rem] leading-[1.02]">{support.relatedLabel}</h2>
                      <p className="mt-4 text-[13px] leading-6 text-foreground/58">{support.relatedBody}</p>
                      <Link to={support.relatedHref} className="mt-6 inline-flex items-center gap-2 text-[12px] font-medium">Explore {support.relatedLabel} <ArrowRight className="h-4 w-4" /></Link>
                    </div>
                    <div className="rounded-[3px] border border-foreground/10 p-7 md:p-8">
                      <div className="text-[10px] uppercase tracking-[0.15em] text-foreground/38">Primary sources</div>
                      <div className="mt-5 border-t border-foreground/10">
                        {support.sources.map((source) => <a key={source.href} href={source.href} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-4 border-b border-foreground/10 py-4 text-[12px] leading-5"><span>{source.label}</span><ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-1" /></a>)}
                      </div>
                    </div>
                  </div>
                )}

                <ArticleAuthorBio slug={post.slug} locale="en" />

                <div className="mt-8 border-t border-foreground/12 pt-6 text-[12px] leading-5 text-foreground/46">This article is general information only and is not legal advice. Specific matters depend on their own facts, deadlines, defendants, insurance, and applicable law.</div>
              </div>
            </div>
          </div>
        </div>
      </article>

      <PageReadingNote notes={readingNotes} />

      {related && (
        <section className="relative z-10 border-t border-foreground/10 bg-[#e9e6e1] py-14 md:py-18">
          <div className="site-shell"><span className="text-[11px] text-foreground/44">Read next</span><Link to={`/blogs/${related.slug}`} className="group mt-4 grid gap-7 lg:grid-cols-[1fr_0.7fr] lg:items-end"><h2 className="editorial-serif max-w-[760px] text-[clamp(2.25rem,3.5vw,3.8rem)] leading-[0.96] tracking-[-0.023em]">{related.title}</h2><div className="flex items-center justify-between border-t border-foreground/15 pt-4 text-[12px] text-foreground/64"><span>{related.category}</span><span className="inline-flex items-center gap-2 transition-transform duration-300 group-hover:translate-x-1">Read article <ArrowRight className="h-4 w-4" /></span></div></Link></div>
        </section>
      )}

      <div className="relative z-10"><Footer /></div>
    </div>
  );
};

export default BlogDetail;
