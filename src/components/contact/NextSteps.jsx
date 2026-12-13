import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

const steps = [
  {
    title: "Have an informal conversation",
    desc: "Call or message us whenever you are ready. Tell us as much or as little as you like, with no obligation.",
  },
  {
    title: "Visit the home",
    desc: "Come and look around, meet the team and see daily life at The New Grange for yourself.",
  },
  {
    title: "Arrange an assessment",
    desc: "If it feels right, we will arrange an assessment to understand your loved one's needs and whether we can meet them.",
  },
  {
    title: "Discuss funding and admission",
    desc: "We will talk through funding and admission arrangements with you, so you know what to expect before moving in.",
  },
];

export default function NextSteps() {
  return (
    <section className="bg-purple-50 px-5 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-semibold text-[#2d1b4e] md:text-4xl">
          Finding the right care, one step at a time
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-600 md:text-lg">
          There is no right place to start. Families can do any of the following,
          or call us on{" "}
          <a href={PHONE_HREF} className="font-medium text-purple-700 underline">
            {PHONE_DISPLAY}
          </a>{" "}
          to talk it through.
        </p>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="rounded-2xl bg-white p-6 shadow-sm">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-600 font-semibold text-white">
                {i + 1}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-[#2d1b4e]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
