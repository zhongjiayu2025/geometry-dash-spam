import type { Metadata } from "next";
import Link from "next/link";
import WaveSimulator from "../../components/WaveSimulator";
import WaveControlGuide from "../../components/WaveControlGuide";
import WaveRhythmLab from "../../components/WaveRhythmLab";
import Breadcrumbs from "../../components/Breadcrumbs";
import CoreTrainingLinks from "../../components/CoreTrainingLinks";

export const metadata: Metadata = {
  title: "Geometry Dash Wave – Play Online Wave Spam Trainer",
  description:
    "Play a Geometry Dash wave trainer online for wave spam, mini wave and precision practice. Compare CPS, timing consistency and repeatable control in your browser.",
  alternates: { canonical: "/geometry-dash-wave" },
  openGraph: {
    title: "Geometry Dash Wave – Play Online Wave Spam Trainer",
    description: "Practice Geometry Dash wave and wave spam online with normal, mini, precision and endless training modes. Compare CPS, timing and control in your browser.",
    url: "https://geometrydashspam.cc/geometry-dash-wave",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Geometry Dash Wave – Play Online Wave Spam Trainer",
    description: "Practice Geometry Dash wave and wave spam online with normal, mini, precision and endless training modes. Compare CPS, timing and control in your browser.",
  },
};

const waveFaqs = [
  {
    q: "What is Geometry Dash wave spam?",
    a: "Wave spam is rapid repeated press-and-release input used to keep the wave moving through tight corridors. The challenge is not only speed, but keeping the spacing between inputs controlled.",
  },
  {
    q: "Does higher CPS make wave spam easier?",
    a: "Not automatically. More inputs can help in some sections, but uneven timing can make the wave path less stable. Compare CPS and timing consistency together.",
  },
  {
    q: "Is this browser trainer identical to Geometry Dash physics?",
    a: "No. It is a practice-oriented browser movement model for training input rhythm and control, not an exact reproduction of the official game engine.",
  },
  {
    q: "Can I play the Geometry Dash Wave trainer online on mobile?",
    a: "Yes. The trainer runs directly in modern browsers and accepts pointer or touch input. Mobile device and browser behavior can still feel different from the official game.",
  },
];

export default function GeometryDashWavePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Geometry Dash Wave Trainer",
    url: "https://geometrydashspam.cc/geometry-dash-wave",
    isPartOf: { "@id": "https://geometrydashspam.cc/#website" },
    publisher: { "@id": "https://geometrydashspam.cc/#organization" },
    applicationCategory: "GameApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    featureList: [
      "Normal Wave practice",
      "Mini Wave practice",
      "Wave Spam practice",
      "Precision Wave practice",
      "Endless Wave practice",
      "CPS and timing consistency metrics",
    ],
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: waveFaqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Practice Geometry Dash Wave Control",
    description: "A step-by-step browser practice routine for normal, mini, spam and precision wave control.",
    step: [
      { "@type": "HowToStep", name: "Choose a wave preset", text: "Start with a preset that matches the skill you want to train." },
      { "@type": "HowToStep", name: "Set difficulty and mode", text: "Adjust corridor difficulty, Mini Wave or Endless Mode before the run." },
      { "@type": "HowToStep", name: "Start the trainer", text: "Hold to rise and release to fall while keeping the wave inside the corridor." },
      { "@type": "HowToStep", name: "Review the run", text: "Compare survival time, CPS and timing consistency across repeated attempts." },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <Breadcrumbs items={[{ label: "Geometry Dash Wave", href: "/geometry-dash-wave" }]} />
      <header className="mx-auto mb-8 max-w-4xl text-center">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-400">Wave practice</p>
        <h1 className="mb-4 text-3xl font-display font-bold text-white md:text-5xl">Geometry Dash Wave</h1>
        <p className="leading-7 text-slate-400">
          Practice <strong className="text-slate-200">Geometry Dash wave</strong> movement and
          <strong className="text-slate-200"> wave spam</strong> with normal, mini, precision and endless presets.
          The trainer separates raw click speed from the harder part: keeping repeated inputs controlled.
        </p>
      </header>

      <section className="mx-auto mb-5 max-w-5xl rounded-2xl border border-blue-500/20 bg-blue-950/15 p-5 md:p-6">
        <div className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-300">Quick answer</div>
        <p className="leading-7 text-slate-300">
          The Geometry Dash wave changes direction when you press and release. Wave spam uses rapid repeated inputs,
          but faster clicking only helps when the spacing between those inputs stays controlled. Use the trainer below
          to practice the movement, then compare raw speed separately with the <Link href="/cps-test" className="text-blue-400 hover:underline">GD CPS Test</Link>.
        </p>
      </section>

      <WaveRhythmLab />
      <section aria-labelledby="wave-rhythm-example" className="mx-auto mb-7 max-w-5xl rounded-xl border border-white/10 bg-slate-900/30 p-5">
        <h2 id="wave-rhythm-example" className="mb-3 text-xl font-bold text-white">Why the same CPS can produce different wave paths</h2>
        <p className="text-sm leading-7 text-slate-300">In the Wave Rhythm Lab, each press-and-release cycle takes the hold time plus the release time. Press frequency equals 1,000 divided by the cycle length in milliseconds. These three example settings all produce 5 CPS, but their vertical paths differ in the site's simplified movement model.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-300">
            <caption className="sr-only">Modeled wave rhythm comparison at 5 CPS</caption>
            <thead className="text-white"><tr><th scope="col" className="p-2">Hold / release</th><th scope="col" className="p-2">Hold share</th><th scope="col" className="p-2">Net direction</th></tr></thead>
            <tbody className="divide-y divide-white/10">
              <tr><td className="p-2">100 / 100 ms</td><td className="p-2">50%</td><td className="p-2">Balanced</td></tr>
              <tr><td className="p-2">150 / 50 ms</td><td className="p-2">75%</td><td className="p-2">Upward</td></tr>
              <tr><td className="p-2">50 / 150 ms</td><td className="p-2">25%</td><td className="p-2">Downward</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm leading-7 text-slate-400">Try the three presets in the lab, then repeat a live run with one difficulty and input device. These are calculated examples, not measured player performance or official Geometry Dash physics. Obstacles and frame timing can affect a live run.</p>
      </section>
      <noscript><p className="mx-auto mb-4 max-w-5xl rounded-lg border border-amber-500/30 bg-amber-950/20 p-4 text-sm text-amber-100">
        Enable JavaScript to change hold and release timing or play the trainer. The practice explanation remains readable without it.
      </p></noscript>
      <WaveSimulator variant="wave" />
      <CoreTrainingLinks variant="wave" />

      <section className="mx-auto mt-14 max-w-5xl space-y-10">
        <div className="rounded-2xl border border-white/10 bg-slate-900/30 p-6 md:p-8">
          <h2 className="mb-3 text-2xl font-bold text-white">What is the Wave in Geometry Dash?</h2>
          <p className="leading-7 text-slate-400">
            Wave gameplay converts press-and-release timing into alternating diagonal movement. Tight wave sections reward precise input spacing: clicking faster only helps when the rhythm remains controlled enough to stay inside the corridor.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-slate-900/25 p-5">
            <h2 className="mb-2 font-bold text-white">Normal Wave</h2>
            <p className="text-sm leading-6 text-slate-400">Build direction-change timing with the standard trainer profile.</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-slate-900/25 p-5">
            <h2 className="mb-2 font-bold text-white">Mini Wave</h2>
            <p className="text-sm leading-6 text-slate-400">Use the Mini Wave toggle for faster vertical movement and smaller correction windows.</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-slate-900/25 p-5">
            <h2 className="mb-2 font-bold text-white">Endless Practice</h2>
            <p className="text-sm leading-6 text-slate-400">Remove the fixed finish goal and focus on a repeatable personal-best run.</p>
          </div>
        </div>

        <WaveControlGuide />

        <section className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-slate-900/30 p-6">
            <h2 className="mb-3 text-2xl font-bold text-white">Geometry Dash wave spam vs raw CPS</h2>
            <p className="text-sm leading-7 text-slate-400">
              Raw CPS tells you how many inputs you can produce. Wave spam also depends on the spacing between those inputs.
              Two runs can have the same average CPS but different paths if one run has much more timing variation.
              Use the <Link href="/cps-test" className="text-blue-400 hover:underline">GD CPS Test</Link> for speed,
              then use this trainer to see whether that speed stays controllable.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-900/30 p-6">
            <h2 className="mb-3 text-2xl font-bold text-white">What the run metrics mean</h2>
            <ul className="space-y-2 text-sm leading-6 text-slate-400">
              <li><strong className="text-slate-200">Average CPS:</strong> clicks divided by run time.</li>
              <li><strong className="text-slate-200">Peak 1s CPS:</strong> the busiest rolling one-second input window.</li>
              <li><strong className="text-slate-200">Timing SD:</strong> variation in the intervals between registered inputs.</li>
              <li><strong className="text-slate-200">Survival time:</strong> how long you kept the wave inside the practice corridor.</li>
            </ul>
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-black/20 p-6 md:p-8">
          <h2 className="mb-4 text-2xl font-bold text-white">How to practice Geometry Dash wave</h2>
          <ol className="space-y-3 text-sm leading-6 text-slate-400">
            <li><strong className="text-white">Start with Normal Wave.</strong> Learn repeatable direction changes before narrowing the corridor.</li>
            <li><strong className="text-white">Compare several runs.</strong> A single lucky survival time is less useful than similar results across multiple attempts.</li>
            <li><strong className="text-white">Move to Mini or Wave Spam.</strong> Increase input density only after basic control is stable.</li>
            <li><strong className="text-white">Use Precision last.</strong> Treat the hardest preset as a consistency check rather than a required benchmark.</li>
          </ol>
        </section>

        <section>
          <h2 className="mb-3 text-2xl font-bold text-white">Wave practice & level guides</h2>
          <p className="mb-5 max-w-3xl text-sm leading-6 text-slate-400">
            Use the trainer for movement practice, then choose the guide that matches your next question instead of mixing level rankings with raw wave mechanics.
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            <Link href="/demon-list/wave-demons" className="rounded-xl border border-blue-500/20 bg-blue-950/10 p-5 hover:border-blue-400/40">
              <h3 className="mb-2 font-bold text-white">Geometry Dash Wave Demons</h3>
              <p className="text-sm leading-6 text-slate-400">
                See wave-focused Demon references with dated Pointercrate rank context.
              </p>
            </Link>
            <Link href="/blog/wave-vs-ufo-spam" className="rounded-xl border border-white/10 bg-slate-900/30 p-5 hover:border-blue-400/40">
              <h3 className="mb-2 font-bold text-white">Wave vs UFO vs Ship Spam</h3>
              <p className="text-sm leading-6 text-slate-400">
                Compare why rapid inputs behave differently across the three movement modes.
              </p>
            </Link>
            <Link href="/blog/notable-wave-spam-levels" className="rounded-xl border border-white/10 bg-slate-900/30 p-5 hover:border-blue-400/40">
              <h3 className="mb-2 font-bold text-white">Notable Wave & Spam Levels</h3>
              <p className="text-sm leading-6 text-slate-400">
                Browse non-ranking level references associated with difficult wave and rapid-input gameplay.
              </p>
            </Link>
          </div>
        </section>

        <section>
          <h2 className="mb-5 text-2xl font-bold text-white">Geometry Dash Wave FAQ</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {waveFaqs.map((item) => (
              <div key={item.q} className="rounded-xl border border-white/10 bg-slate-900/30 p-5">
                <h3 className="mb-2 font-bold text-white">{item.q}</h3>
                <p className="text-sm leading-6 text-slate-400">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap gap-3">
          <Link href="/" className="rounded-lg border border-white/10 px-4 py-2 text-sm font-bold text-white">Spam Test</Link>
          <Link href="/cps-test" className="rounded-lg border border-white/10 px-4 py-2 text-sm font-bold text-white">CPS Test</Link>
          <Link href="/demon-list/wave-demons" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white">Wave Demon Guide</Link>
        </div>
      </section>
    </>
  );
}
