import { HugeiconsIcon } from "@hugeicons/react";
import {
  Alert02Icon,
  Call02Icon,
  CheckmarkCircle02Icon,
  Download04Icon,
  InformationCircleIcon,
} from "@hugeicons/core-free-icons/index";
import { FUNDING_GUIDE_PDF, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

// Content from the home's leaflet "Private Funding & Benefits" (information
// checked June 2026). Update the figures here when the leaflet is updated.
const CAPITAL_LIMIT = "£23,250";

const benefits = [
  {
    title: "Attendance Allowance",
    points: [
      "For people who are State Pension age or older and need help or supervision due to illness, disability or frailty.",
      "It is not means-tested, so income and savings do not affect the claim.",
      "2026/27 weekly rates: lower rate £76.70; higher rate £114.60.",
      "If the resident pays all care home fees themselves, Attendance Allowance can usually continue. If the council or NHS funds the placement, it will usually stop after 28 days.",
    ],
  },
  {
    title: "Pension Credit",
    points: [
      "May help residents over State Pension age who are on a low income.",
      "Can be worth checking even if the resident has a small pension, savings or owns a home.",
      "A successful claim can sometimes open access to other support, depending on circumstances.",
    ],
  },
  {
    title: "NHS Continuing Healthcare (CHC)",
    points: [
      "A full package of care funded by the NHS where a person has a primary health need. It is not means-tested.",
      "Ask the GP, district nurse, social worker or care home manager if a CHC checklist may be appropriate after a significant change in health needs.",
      "You will only be eligible for CHC if you have a nursing need, so you will need input from the district nurses or be cared for in a nursing home.",
      "Although we have had some residents funded by CHC, you would need to have complex care needs, where your needs are not met by routine care.",
    ],
  },
  {
    title: "NHS-funded Nursing Care (FNC)",
    points: [
      "For eligible residents in a nursing home who need care from a registered nurse and do not qualify for CHC.",
      "In England from 1 April 2026, the standard rate is £267.68 per week, paid directly to the nursing home.",
      "You can only get FNC if you are in a nursing home. The New Grange is a residential care home and would not get FNC.",
    ],
  },
];

const capitalLimits = [
  ["Over £23,250", "Resident normally pays full care fees."],
  ["£14,250 to £23,250", "Council may contribute, but tariff income is usually taken into account."],
  ["Under £14,250", "Capital is usually disregarded, but income such as pensions may still be used towards fees."],
];

const askCouncilFor = [
  "a care needs assessment, if one is not already in place;",
  "a financial assessment / means test;",
  "confirmation of what the council will contribute and from what date;",
  "advice about any third-party top-up, if the chosen home costs more than the council’s agreed rate.",
];

const property = [
  "The home may be included in the financial assessment unless an exemption applies, for example a spouse or certain qualifying relatives still live there.",
  "The property is usually disregarded for the first 12 weeks of a permanent care home placement.",
  "Ask the local authority about a Deferred Payment Agreement if the resident has low accessible savings but owns a property. This is a loan secured against the property and independent financial advice is recommended.",
  "Some people rent the property out and opt for the deferred payment option, using any rent from the property to fund care home fees and having a deferred payment for the outstanding monthly fee. Again, financial advice is recommended.",
  "Some people choose to sell the property and use the funds to pay their care home fees.",
  "Contact Carewise for advice. The Carewise funding scheme offers access to a panel of care fees specialists who are experts in this field.",
];

const prepare = [
  "National Insurance number and date of birth.",
  "Pension and benefits letters.",
  "Bank, building society and investment statements.",
  "Property details, mortgage details and insurance information, if relevant.",
  "Lasting Power of Attorney, deputyship or appointee paperwork, if applicable.",
  `Care home fee statements and the expected date savings may fall below ${CAPITAL_LIMIT}.`,
];

const checklist = [
  {
    title: "Apply for or review",
    items: [
      "Attendance Allowance: if not already claimed, or review if care needs have increased.",
      "Pension Credit: check eligibility, particularly where income is low.",
      "Council Tax position: notify the council if the resident’s home is empty or circumstances have changed.",
      "NHS Continuing Healthcare: request consideration if needs are primarily health-related or have increased.",
      "NHS-funded Nursing Care: if the resident is in a nursing home and needs registered nursing care.",
    ],
  },
  {
    title: "When to notify DWP",
    items: [
      "Moving permanently into a care home.",
      "A hospital stay or NHS-funded period of care.",
      "Local authority funding starts or stops.",
      "The resident’s care needs change significantly.",
      "A change in appointee, deputy or Power of Attorney arrangements.",
    ],
  },
  {
    title: `3 months before savings fall below ${CAPITAL_LIMIT}`,
    items: [
      "Contact Adult Social Care for the local authority responsible for the resident.",
      "Request a care needs assessment and financial assessment.",
      "Ask what documents they need and send copies promptly.",
      "Ask whether the home’s fee is above the council’s usual rate and whether a top-up may be needed.",
      "Keep written records of all calls, emails and dates.",
      "Keep Emma Ronney and Tracey Flett informed when approaching the council for funding so we can support you.",
    ],
  },
];

const contacts = [
  { name: "West Sussex Adult Social Care", phone: "01243 642121", email: "Socialcare@westsussex.gov.uk" },
  { name: "DWP Attendance Allowance helpline", phone: "0800 731 0122" },
  { name: "Pension Credit claim line", phone: "0800 99 1234" },
  { name: "Age UK", phone: "0800 019 1310" },
  { name: "Citizens Advice", phone: "0808 278 7969" },
  { name: "Carewise", phone: "0330 222 7000", email: "Carewise@westsussex.gov.uk" },
];

const tel = (number) => `tel:${number.replace(/\s/g, "")}`;

function DownloadButton({ className = "" }) {
  return (
    <a
      href={FUNDING_GUIDE_PDF}
      download="The-New-Grange-Private-Funding-and-Benefits.pdf"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-purple-600 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-purple-700 ${className}`}
    >
      <HugeiconsIcon icon={Download04Icon} size={20} />
      Download the guide (PDF, 3 pages)
    </a>
  );
}

function SectionHeading({ number, children }) {
  return (
    <h2 className="flex items-baseline gap-3 text-2xl font-semibold text-[#2d1b4e] md:text-3xl">
      <span className="text-purple-600">{number}.</span>
      {children}
    </h2>
  );
}

function Ticks({ items }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed text-gray-700">
          <HugeiconsIcon icon={CheckmarkCircle02Icon} size={20} className="mt-0.5 shrink-0 text-purple-600" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function KeepUsInformed() {
  return (
    <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 leading-relaxed text-gray-800">
      <strong>Please keep Emma Ronney and Tracey Flett informed</strong> when you
      are approaching the council for funding, so that we can support you and help
      provide any information needed by the local authority. Call us on{" "}
      <a href={PHONE_HREF} className="font-semibold text-purple-700 underline">
        {PHONE_DISPLAY}
      </a>
      .
    </div>
  );
}

export default function FundingGuide() {
  return (
    <section className="px-5 pt-28 pb-10 md:px-10 lg:pt-44">
      <div className="mx-auto max-w-5xl">
        {/* Intro */}
        <p className="text-sm font-semibold uppercase tracking-widest text-purple-600">
          Care Fees and Funding
        </p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight text-[#2d1b4e] md:text-6xl">
          Private Funding &amp; Benefits
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-600">
          A helpful guide for relatives of residents who pay privately for care.
        </p>
        <DownloadButton className="mt-8" />

        <div className="mt-10 flex gap-3 rounded-2xl border border-purple-100 bg-purple-50 p-5 text-gray-700">
          <HugeiconsIcon icon={InformationCircleIcon} size={22} className="mt-0.5 shrink-0 text-purple-600" />
          <p className="leading-relaxed">
            This guide gives general information for families in England. Benefit
            rules can change and each resident’s circumstances are different, so
            please check with GOV.UK, the local authority, Age UK, Citizens Advice
            or an independent financial adviser before making decisions.
          </p>
        </div>

        <div className="mt-16 space-y-16">
          {/* 1 */}
          <div>
            <SectionHeading number="1">What does “privately funded” mean?</SectionHeading>
            <p className="mt-4 leading-relaxed text-gray-700">
              A resident is usually privately funded, also called a self-funder,
              when they are responsible for paying the full cost of their care home
              fees from their own income, savings, investments or property.
            </p>
            <p className="mt-3 leading-relaxed text-gray-700">
              In England, residents with capital over {CAPITAL_LIMIT} normally pay
              the full cost of their care. The local authority generally starts to
              consider support once capital is below the upper capital limit of{" "}
              {CAPITAL_LIMIT}.
            </p>
          </div>

          {/* 2 */}
          <div>
            <SectionHeading number="2">Benefits families should check</SectionHeading>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                  <h3 className="text-xl font-semibold text-[#2d1b4e]">{benefit.title}</h3>
                  <Ticks items={benefit.points} />
                </div>
              ))}
            </div>
          </div>

          {/* 3 */}
          <div>
            <SectionHeading number="3">When savings approach the threshold</SectionHeading>
            <p className="mt-4 leading-relaxed text-gray-700">
              Do not wait until the money has run out. Contact the resident’s local
              authority Adult Social Care team around 3 months before savings are
              expected to fall below {CAPITAL_LIMIT} and ask for:
            </p>
            <Ticks items={askCouncilFor} />
            <div className="mt-6 flex gap-3 rounded-2xl border border-red-200 bg-red-50 p-5 text-gray-800">
              <HugeiconsIcon icon={Alert02Icon} size={22} className="mt-0.5 shrink-0 text-red-600" />
              <p className="leading-relaxed">
                <strong>Important:</strong> councils usually fund from the date you
                contact them. If the resident’s savings have already fallen below
                the limit before you contact the council, they may not backdate help.
              </p>
            </div>
            <div className="mt-4">
              <KeepUsInformed />
            </div>
          </div>

          {/* 4 */}
          <div>
            <SectionHeading number="4">Capital limits in England</SectionHeading>
            <div className="mt-6 overflow-hidden rounded-2xl border border-gray-200">
              <table className="w-full text-left">
                <thead className="bg-[#2d1b4e] text-white">
                  <tr>
                    <th scope="col" className="w-2/5 px-5 py-4 font-semibold">Capital / savings</th>
                    <th scope="col" className="px-5 py-4 font-semibold">What this usually means</th>
                  </tr>
                </thead>
                <tbody>
                  {capitalLimits.map(([amount, meaning], i) => (
                    <tr key={amount} className={i % 2 ? "bg-purple-50/60" : "bg-white"}>
                      <th scope="row" className="px-5 py-4 align-top font-semibold text-[#2d1b4e]">{amount}</th>
                      <td className="px-5 py-4 leading-relaxed text-gray-700">{meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 5 */}
          <div>
            <SectionHeading number="5">If the resident owns a property</SectionHeading>
            <Ticks items={property} />
          </div>

          {/* 6 */}
          <div>
            <SectionHeading number="6">What relatives can prepare</SectionHeading>
            <Ticks items={prepare} />
          </div>

          {/* Checklist */}
          <div className="rounded-3xl bg-purple-50 p-6 md:p-10">
            <h2 className="text-2xl font-semibold text-[#2d1b4e] md:text-3xl">Relative checklist</h2>
            <div className="mt-6 grid gap-8 lg:grid-cols-3">
              {checklist.map((group) => (
                <div key={group.title}>
                  <h3 className="text-lg font-semibold text-purple-700">{group.title}</h3>
                  <Ticks items={group.items} />
                </div>
              ))}
            </div>
          </div>

          {/* Contacts */}
          <div>
            <h2 className="text-2xl font-semibold text-[#2d1b4e] md:text-3xl">Helpful contacts</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {contacts.map((c) => (
                <li key={c.name} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                  <p className="font-semibold text-[#2d1b4e]">{c.name}</p>
                  <a href={tel(c.phone)} className="mt-2 inline-flex items-center gap-2 font-semibold text-purple-700 hover:underline">
                    <HugeiconsIcon icon={Call02Icon} size={16} />
                    {c.phone}
                  </a>
                  {c.email && (
                    <a href={`mailto:${c.email}`} className="mt-1 block break-all text-sm text-gray-600 hover:underline">
                      {c.email}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Download again + sources */}
          <div className="border-t border-gray-200 pt-10">
            <DownloadButton />
            <p className="mt-6 text-sm leading-relaxed text-gray-500">
              Information checked: June 2026. Sources used: GOV.UK Attendance
              Allowance, GOV.UK social care charging guidance 2026/27, NHS social
              care guidance, NHS-funded Nursing Care guidance, Age UK care home
              funding factsheets. This guide is for general guidance only and is
              not financial or legal advice.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
