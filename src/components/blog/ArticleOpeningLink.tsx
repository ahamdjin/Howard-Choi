import { ArticleParagraph } from "@/components/blog/ArticleParagraph";
import { getBlogBySlug } from "@/data/blogs";
import type { SiteLocale } from "@/data/injurySite";
import { localizedContentHref } from "@/lib/localized-path";

const destinations = {
  totalLoss: ["/blogs/what-happens-when-car-is-totaled-california", "see how insurers value a totaled car and what to check on the offer", "ver cómo se calcula el valor de un auto declarado pérdida total", "전손 차량의 가치 산정 방법 보기"],
  propertyClaim: ["/blogs/third-party-car-insurance-claim-california", "see how to file a vehicle damage claim with the other driver’s insurer", "ver cómo presentar un reclamo por daños al vehículo ante la otra aseguradora", "상대 운전자 보험사에 차량 손해를 청구하는 방법 보기"],
  fault: ["/blogs/california-comparative-fault-personal-injury", "see how shared fault can affect a California injury claim", "ver cómo influye la culpa compartida en un reclamo", "공동 과실이 상해 청구에 미치는 영향 보기"],
  car: ["/practice-areas/car-accidents", "get help with a Buena Park car accident claim", "obtener ayuda con su reclamación por un choque en Buena Park", "부에나파크 자동차 사고 청구 도움 받기"],
  crash: ["/blogs/what-to-do-after-a-car-accident-in-california", "see what to do after a California car accident", "ver qué hacer después de un choque en California", "캘리포니아 자동차 사고 후 해야 할 일 보기"],
  injury: ["/practice-areas/personal-injury", "explore help with a Buena Park personal injury claim", "explorar opciones para un reclamo por lesiones personales", "개인상해 청구 지원 살펴보기"],
  evidence: ["/blogs/elements-of-negligence-california", "see what evidence helps establish negligence", "ver qué pruebas ayudan a demostrar negligencia", "과실 입증에 도움이 되는 증거 보기"],
  bills: ["/blogs/medical-bills-while-car-accident-claim-pending-california", "see how to manage medical bills during a crash claim", "ver cómo manejar los gastos médicos durante un reclamo", "사고 청구 중 의료비 처리 방법 보기"],
  work: ["/blogs/workers-comp-step-by-step-process-of-filing-a-workers-comp-claim-in-california", "see how to start a California workers’ compensation claim", "ver cómo iniciar un reclamo de compensación laboral", "캘리포니아 산재 보상 청구 시작 방법 보기"],
  workEvidence: ["/blogs/cumulative-trauma-workers-comp-california", "see how to document an injury that develops at work", "ver cómo documentar una lesión laboral progresiva", "서서히 발생한 업무상 부상 기록 방법 보기"],
  bike: ["/practice-areas/bicycle-accidents", "explore help after a Buena Park bicycle crash", "explorar opciones de ayuda después de un choque en bicicleta", "부에나파크 자전거 사고 지원 살펴보기"],
  moto: ["/practice-areas/motorcycle-accidents", "see what matters in a motorcycle accident claim", "ver qué importa en un reclamo por accidente de motocicleta", "오토바이 사고 청구에 필요한 정보 보기"],
  pedestrian: ["/practice-areas/pedestrian-accidents", "explore help after a pedestrian accident", "explorar opciones después de un atropello", "보행자 사고 지원 살펴보기"],
  truck: ["/practice-areas/truck-accidents", "see how a truck accident claim is investigated", "ver cómo se investiga un reclamo por un accidente de camión", "트럭 사고 청구 조사 과정 보기"],
  rideshare: ["/practice-areas/rideshare-accidents", "explore help with an Uber or Lyft accident claim", "explorar ayuda con un reclamo por un choque de Uber o Lyft", "우버·리프트 사고 청구 지원 살펴보기"],
  dog: ["/practice-areas/dog-bites", "see what to document after a dog bite", "ver qué documentar después de una mordedura de perro", "개 물림 사고 후 기록할 내용 보기"],
  serious: ["/practice-areas/serious-injuries", "explore help with a serious injury claim", "explorar ayuda con un reclamo por lesiones graves", "중상해 청구 지원 살펴보기"],
  fall: ["/practice-areas/slip-and-fall", "see what evidence matters after a fall", "ver qué pruebas importan después de una caída", "낙상 사고에 필요한 증거 보기"],
  death: ["/practice-areas/wrongful-death", "learn about wrongful death claims in Buena Park", "conocer las opciones en casos de muerte por negligencia", "부에나파크 사망 손해배상 청구 알아보기"],
  library: ["/blogs", "browse the firm’s California injury and insurance guides", "consultar las guías sobre lesiones y seguros", "상해 및 보험 가이드 찾아보기"],
} as const;

type Topic = keyof typeof destinations;

const topicBySlug: Record<string, Topic> = {
  "insurance-how-does-gap-insurance-work": "totalLoss",
  "diminished-value-claim-california": "propertyClaim",
  "elements-of-negligence-california": "fault",
  "california-motorcycle-insurance": "moto",
  "california-motorcycle-license-permit-requirements": "moto",
  "mopeds-vs-scooters-california": "crash",
  "california-e-bike-laws": "bike",
  "california-electric-scooter-accident-evidence": "evidence",
  "exotic-animal-laws-by-state": "library",
  "blunt-force-trauma-determining-liability-in-blunt-trauma-lawsuits": "serious",
  "california-catastrophic-injury-guide": "serious",
  "caltrans-quickmap-work-zone-lane-closures": "crash",
  "california-construction-accident-claims": "work",
  "cumulative-trauma-workers-comp-california": "work",
  "what-does-a-disability-attorney-do-california": "work",
  "workers-comp-step-by-step-process-of-filing-a-workers-comp-claim-in-california": "workEvidence",
  "california-defective-product-injury-claims": "evidence",
  "california-defamation-libel-slander-basics": "evidence",
  "intentional-infliction-of-emotional-distress-california": "evidence",
  "intentional-torts-california": "evidence",
  "invasion-of-privacy-california": "evidence",
  "medical-liens-california-injury-settlements": "bills",
  "medical-payments-coverage-medpay-california": "bills",
  "volcadura-suv-california": "car",
};

const relatedLegalOpenings: Record<string, { target: string; text: string }> = {
  "elements-of-negligence-california": {
    target: "intentional-torts-california",
    text: "If the conduct may have been deliberate, see [how California distinguishes intentional torts from negligence](/blogs/intentional-torts-california).",
  },
  "california-defamation-libel-slander-basics": {
    target: "invasion-of-privacy-california",
    text: "If the dispute is about how someone obtained or disclosed private information, see [which California privacy claims may apply and what evidence to keep](/blogs/invasion-of-privacy-california).",
  },
  "intentional-torts-california": {
    target: "elements-of-negligence-california",
    text: "If the evidence points to carelessness, see [what you need to show in a California negligence claim](/blogs/elements-of-negligence-california).",
  },
  "invasion-of-privacy-california": {
    target: "california-defamation-libel-slander-basics",
    text: "If someone published a false statement that harmed your reputation, [compare California libel and slander claims](/blogs/california-defamation-libel-slander-basics).",
  },
};

function openingTopic(slug: string): Topic {
  const assigned = topicBySlug[slug];
  if (assigned) return assigned;
  if (/motorcycle/.test(slug)) return "moto";
  if (/bicycle/.test(slug)) return "bike";
  if (/pedestrian|jaywalking/.test(slug)) return "pedestrian";
  if (/rideshare|uber-lyft/.test(slug)) return "rideshare";
  if (/truck/.test(slug)) return "truck";
  if (/dog-bite/.test(slug)) return "dog";
  if (/wrongful-death|disneyland-deaths/.test(slug)) return "death";
  if (/brain-injury/.test(slug)) return "serious";
  if (/slip-and-fall/.test(slug)) return "fall";
  if (/speed-law|seat-?belt|window-tint|license-plates|carolina-squat|safest-cars|impaired|alcohol-related|dui|without-a-license/.test(slug)) return "crash";
  if (/car-|accident|insurance|insur|collision|rollover|subrogation|diminished-value/.test(slug)) return "car";
  if (/personal-injury|negligence/.test(slug)) return "injury";
  return "library";
}

export function ArticleOpeningLink({ slug, locale }: { slug: string; locale: SiteLocale }) {
  const legalOpening = locale === "en" ? relatedLegalOpenings[slug] : undefined;
  const [path, en, es, ko] = destinations[openingTopic(slug)];
  const href = localizedContentHref(path, locale);
  const englishOnly = locale !== "en" && href === path && path !== "/blogs";
  const text = locale === "es"
    ? `Si necesita orientación, puede [${es}](${href})${englishOnly ? " (en inglés)" : ""}.`
    : locale === "ko"
      ? `관련 안내: [${ko}](${href})${englishOnly ? " (영어)" : ""}.`
    : legalOpening && getBlogBySlug(legalOpening.target)
      ? legalOpening.text
      : `For the next step, [${en}](${href}).`;
  return <div data-article-opening-link className="mt-4 max-w-[730px] text-sm leading-6 text-foreground/80">
    <ArticleParagraph text={text} />
  </div>;
}
