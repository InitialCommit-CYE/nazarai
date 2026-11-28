import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { CountUp } from "@/components/site/count-up";
import { PauseOffscreen } from "@/components/site/pause-offscreen";
import { ArrowLink, QuietLink } from "@/components/ui/arrow-link";
import { DISCLAIMER } from "@/lib/clinical";
import { demoHref } from "@/lib/demo";
import retinaHeat from "@/public/landing/retina-heat.jpg";
import retina from "@/public/landing/retina.jpg";

/* The front door. Judges and clinics come here to try the product, so the first screen gets them into the app
   in one click; the short story underneath is for anyone who scrolls. Every number is sourced or measured:
   model figures come from ml/reports/metrics.json (model efficientnet_b3-384-202611251638); update both together.
   The retina images are a public IDRiD photo (CC BY 4.0) and the app's own Grad-CAM output for it. */

const STEPS = [
  { n: "01", title: "Quality gate", body: "Blurry, dark or not a retina? It asks for a retake instead of guessing." },
  { n: "02", title: "Grade 0 to 4", body: "The international diabetic retinopathy scale, as a continuous score." },
  { n: "03", title: "Where it looked", body: "A heatmap a human can check before trusting the result." },
];

const GRADES = [
  { file: "grade0-no-dr.jpg", g: 0, label: "No DR", action: "Rescreen in 12 months", dot: "bg-routine" },
  { file: "grade1-mild.jpg", g: 1, label: "Mild", action: "Rescreen in 12 months", dot: "bg-routine" },
  { file: "grade2-moderate.jpg", g: 2, label: "Moderate", action: "Refer", dot: "bg-refer" },
  { file: "grade3-severe.jpg", g: 3, label: "Severe", action: "Refer urgently", dot: "bg-urgent" },
  { file: "grade4-proliferative.jpg", g: 4, label: "Proliferative", action: "Refer urgently", dot: "bg-urgent" },
] as const;

const BANDS: [string, string[]][] = [
  ["sd-band", ["Quality gate", "Grade 0 to 4", "Where it looked", "Urdu and English"]],
  ["sd-band-rev", ["Refer urgently", "Refer", "Rescreen in 12 months", "Retake the photo"]],
];

const OUTCOMES = [
  { label: "Rescreen in 12 months", dot: "bg-routine" },
  { label: "Refer to an eye specialist", dot: "bg-refer" },
  { label: "Refer urgently", dot: "bg-urgent" },
  { label: "Retake the photo", dot: "bg-[#9ba1a9]" },
];

const SAFETY = [
  ["Screening support, never a diagnosis", "Every result and report says so, in Urdu and English."],
  ["Unsure means refer", "A borderline score or low confidence never becomes “you’re fine”."],
  ["Bad photos are rejected", "The quality gate stops them before grading, with retake advice."],
  ["A human can check it", "The heatmap shows where the model looked; the specialist records the outcome."],
  ["No photo is kept", "Retina images are deleted right after grading. Demo patients are synthetic."],
  ["Tuned for sensitivity", "A missed eye costs more than an extra visit, so the threshold over-refers."],
];

function Retina({ heat, size, scan, breathe, radar, priority, className }: { heat?: boolean; size: string; scan?: boolean; breathe?: boolean; radar?: boolean; priority?: boolean; className?: string }) {
  return (
    <div className={`relative shrink-0 overflow-hidden rounded-full bg-black ${size} ${className ?? ""}`}>
      <Image
        src={heat ? retinaHeat : retina}
        alt={heat ? "Retina photo with the AI attention heatmap over it" : "A colour retina (fundus) photo"}
        fill
        sizes="(min-width: 1024px) 420px, 70vw"
        className="object-cover"
        placeholder="blur"
        priority={priority}
      />
      {breathe && <Image src={retinaHeat} alt="" fill sizes="(min-width: 1024px) 420px, 70vw" className="heat-breathe object-cover" loading="eager" />}
      {radar && <div className="radar" aria-hidden="true" />}
      {scan && <div className="scan-line scan-once" aria-hidden="true" />}
    </div>
  );
}

function Reading({ label, children, className, delay }: { label: string; children: React.ReactNode; className?: string; delay?: string }) {
  return (
    <div className={`absolute flex flex-col gap-0.5 rounded-2xl border border-white/10 bg-[#121418] px-4 py-3 ${className ?? ""}`} style={delay ? { animationDelay: delay } : undefined}>
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-[0.9375rem] font-medium">{children}</span>
    </div>
  );
}

function SectionIntro({ label, title, muted, children, centered }: { label: string; title: React.ReactNode; muted?: string; children?: React.ReactNode; centered?: boolean }) {
  return (
    <div className={`reveal ${centered ? "mx-auto max-w-4xl text-center" : "max-w-3xl"}`}>
      <p className="eyebrow">{label}</p>
      <h2 className="font-display mt-5 text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.1] text-balance">
        <span className="sd-left inline-block">{title}</span>
        {muted && (
          <>
            <br />
            <span className="sd-right inline-block text-[#6b7178]">{muted}</span>
          </>
        )}
      </h2>
      {children && <div className={`mt-6 max-w-[34rem] text-[1.0625rem] leading-[1.7] text-ink-muted ${centered ? "mx-auto" : ""}`}>{children}</div>}
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative -mt-[4.75rem] overflow-x-clip">
      {/* Backdrop: close-up eye photo (stock image), darkened so the copy stays readable and faded into the page */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[115svh] min-h-[46rem]">
        <Image src="/landing/hero-bg.jpg" alt="" fill priority sizes="100vw" className="object-cover object-[65%_center] opacity-60" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#060708_8%,rgba(6,7,8,0.55)_55%,rgba(6,7,8,0.25)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[45%] bg-[linear-gradient(180deg,transparent,#060708)]" />
      </div>
      <PauseOffscreen />
      {/* 1 · The front door */}
      <section data-pause-offscreen className="sd-hero relative mx-auto grid min-h-[100svh] max-w-7xl items-center gap-12 px-5 pt-32 pb-28 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:pt-28">
        <div className="sd-hero-copy relative z-10 max-w-[46rem]">
          <p className="flex items-center gap-3 text-[0.8125rem] text-ink-muted">
            <span className="size-2 rounded-full border-2 border-foreground" aria-hidden />
            Diabetic eye screening for Pakistan’s clinics
          </p>
          <h1 className="font-display mt-6 text-[clamp(2.75rem,5vw,4.5rem)] leading-[1.04] tracking-[-0.045em]">
            Every diabetic eye,
            <br />
            screened at the clinic
          </h1>
          <p className="mt-7 max-w-[27.5rem] text-[1.0625rem] leading-[1.7] text-ink-muted">
            A health worker takes one retina photo. NazarAI checks it, grades diabetic retinopathy and says who must see an eye
            specialist, in Urdu and English.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <ArrowLink href={demoHref("health-worker")} plain>Try it as the health worker</ArrowLink>
            <QuietLink href={demoHref("eye-specialist")} plain>Or as the eye specialist</QuietLink>
          </div>
          <p className="mt-5 max-w-[24rem] text-xs leading-relaxed text-muted-foreground">
            One click, no sign-up. A short guide walks you through. Public dataset images, synthetic patients.
          </p>
        </div>

        <div className="sd-hero-eye relative lg:top-32 lg:left-40 mx-auto lg:mr-0 flex aspect-square w-full max-w-[32rem] lg:max-w-[21.25rem] items-center justify-center">
          <div className="orbit absolute inset-0" aria-hidden="true" />
          <div className="aperture-ring absolute inset-[9%] border-white/10" />
          <Retina size="size-[64%]" scan breathe radar priority />
          <div aria-hidden="true">
            <Reading label="Photo quality" className="reading-cycle top-[6%] left-0" delay="0.8s">
              <span className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-routine" /> Passed
              </span>
            </Reading>
            <Reading label="Grade" className="reading-cycle top-[44%] right-0" delay="2.2s">
              <span className="font-mono">2.05</span> · Moderate
            </Reading>
            <Reading label="Decision" className="reading-cycle bottom-[4%] left-[4%]" delay="3.6s">
              <span className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-refer" /> Refer to eye specialist
              </span>
            </Reading>
          </div>
        </div>

        <a href="#how-it-works" className="absolute bottom-8 left-5 flex min-h-11 items-center gap-3 text-xs text-ink-muted hover:text-foreground sm:left-8">
          <ArrowDown className="size-4" strokeWidth={1.5} aria-hidden /> How a screening works
        </a>
        <Link href="/performance" className="absolute right-5 bottom-8 hidden min-h-11 items-center gap-3 text-xs text-ink-muted hover:text-foreground sm:right-8 sm:flex">
          99.4% of referable eyes caught on 516 unseen photos <ArrowUpRight className="size-4" strokeWidth={1.5} aria-hidden />
        </Link>
      </section>

      {/* 2 · Why, and how it works */}
      <section id="how-it-works" className="scroll-mt-28 border-t border-white/[0.06]">
        <div id="why-it-matters" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-28">
          <SectionIntro
            label="Why it matters"
            title={
              <>
                <CountUp value={34.5} decimals={1} className="min-w-[3.3ch]" /> million adults in Pakistan have diabetes.
              </>
            }
            muted="There are 15 eye doctors per million people." centered>
            <p>
              Each of them needs a retina check every year. Diabetic retinopathy causes no symptoms until sight is lost, and it is
              treatable if caught early.
            </p>
            <p className="mt-4 text-xs text-muted-foreground">
              <a className="underline-offset-2 hover:underline" href="https://diabetesatlas.org/data-by-location/country/pakistan/" target="_blank" rel="noreferrer">
                IDF Diabetes Atlas, 11th ed. (2025)
              </a>{" "}
              ·{" "}
              <a className="underline-offset-2 hover:underline" href="https://tribune.com.pk/story/2622323/eyesight-crisis-deepens-across-pakistan" target="_blank" rel="noreferrer">
                Express Tribune, Aug 2026
              </a>
            </p>
          </SectionIntro>

          <div className="reveal mt-24 grid items-center gap-16 lg:grid-cols-2">
            <div>
              <h3 className="font-display text-3xl tracking-[-0.03em] sm:text-4xl">
                So the photo is read
                <br />
                <span className="text-[#6b7178]">at the clinic</span>
              </h3>
              <ol className="mt-10">
                {STEPS.map((s) => (
                  <li key={s.n} className="sd-step grid grid-cols-[2.5rem_1fr] gap-4 border-t border-white/[0.07] py-6 last:border-b">
                    <span className="pt-1 font-mono text-xs text-muted-foreground">{s.n}</span>
                    <div>
                      <p className="text-xl font-medium tracking-[-0.02em]">{s.title}</p>
                      <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div data-pause-offscreen className="relative mx-auto flex aspect-square w-full max-w-[34rem] items-center justify-center">
              <div className="orbit absolute inset-0" aria-hidden="true" />
              <Retina heat radar size="size-[76%]" className="sd-turn-in" />
              <Reading label="Photo quality" className="drift top-[14%] left-0">
                <span className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-routine" aria-hidden /> Passed
                </span>
              </Reading>
              <Reading label="Grade" className="drift right-0 bottom-[16%]" delay="-2.5s">
                <span className="font-mono">2.05</span> · Moderate
              </Reading>
            </div>
          </div>
        </div>
      </section>

      {/* Words that move sideways with the scroll */}
      <div aria-hidden="true" className="flex flex-col gap-3 overflow-clip border-t border-white/[0.06] py-14 sm:py-16">
        {BANDS.map(([cls, words]) => (
          <div key={cls} className={`${cls} flex w-max gap-[0.7em] whitespace-nowrap font-display text-[clamp(1.75rem,3.6vw,3.25rem)] leading-[1.15] tracking-[-0.035em]`}>
            {[...words, ...words, ...words].map((w, i) => (
              <span key={i} className={i % 2 ? "text-[#6b7178]" : "text-foreground"}>
                {w} <span className="text-[#3a3e45]">·</span>
              </span>
            ))}
          </div>
        ))}
      </div>

      {/* 2a · The camera: a patient being examined at the clinic (stock photo) */}
      <section aria-labelledby="camera-title" className="border-t border-white/[0.06]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:py-28">
          <div className="reveal relative aspect-[3/2] overflow-hidden rounded-[20px] border border-white/[0.08]">
            <Image src="/landing/fundus-exam.jpg" alt="A clinician examining a patient's eye with an eye-exam instrument" fill sizes="(min-width: 1024px) 620px, 100vw" className="object-cover" />
          </div>
          <div className="reveal">
            <h2 id="camera-title" className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.1]">
              One photo of the back of the eye
            </h2>
            <p className="mt-6 max-w-[30rem] text-[1.0625rem] leading-[1.7] text-ink-muted">
              A fundus camera takes the picture in under a minute, and the health worker does not need to be an eye specialist.
              NazarAI reads it from there.
            </p>
          </div>
        </div>
      </section>

      {/* 2b · All five stages of the disease, as the model sees them */}
      <section aria-labelledby="grades-title" className="border-t border-white/[0.06]">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-28">
          <div className="reveal flex flex-wrap items-end justify-between gap-6">
            <h2 id="grades-title" className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.1]">
              Five grades
              <br />
              <span className="text-[#6b7178]">Three actions</span>
            </h2>
            <p className="text-xs text-muted-foreground">IDRiD photos with their published reference grades · CC BY 4.0</p>
          </div>
          <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-5">
            {GRADES.map((g) => (
              <li key={g.g} className="reveal group">
                <div className="relative aspect-square">
                  <div className="aperture-ring absolute inset-0" />
                  <div className="absolute inset-[8%] overflow-hidden rounded-full bg-black">
                    <Image src={`/demo/${g.file}`} alt={`Retina photo, reference grade ${g.g} (${g.label})`} fill sizes="(min-width: 1024px) 220px, 45vw" className="scale-[1.3] object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.42]" />
                  </div>
                </div>
                <p className="mt-6 text-lg font-medium tracking-[-0.01em]">
                  {g.g} <span className="text-muted-foreground">{g.label}</span>
                </p>
                <p className="mt-2 flex items-center gap-2 text-[0.8125rem] text-ink-muted">
                  <span className={`size-1.5 rounded-full ${g.dot}`} aria-hidden="true" />
                  {g.action}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3 · The decision, the evidence */}
      <section id="evidence" className="scroll-mt-28 px-3 sm:px-5">
        <div className="sd-open mx-auto max-w-[88rem] rounded-[28px] bg-[#d6d1c6] px-6 py-12 text-[#14110d] sm:px-12 sm:py-16">
          <p className="flex items-center gap-3 text-[0.8125rem] text-[#4a4339]">
            <span className="size-2 rounded-full bg-refer ring-[1.5px] ring-black/25" aria-hidden="true" />
            Then one clear instruction
          </p>
          <h2 className="font-display mt-5 text-[clamp(2.6rem,6.5vw,5.5rem)] leading-[1] tracking-[-0.045em]">Refer to an eye specialist</h2>
          <p dir="rtl" lang="ur" className="urdu mt-3 text-start text-2xl sm:text-3xl">
            آنکھوں کے ماہر ڈاکٹر کو دکھائیں
          </p>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-black/[0.12] pt-6 text-sm text-[#4a4339]">
            {OUTCOMES.map((o) => (
              <li key={o.label} className="flex items-center gap-2.5">
                <span className={`size-2 rounded-full ring-[1.5px] ring-black/25 ${o.dot}`} aria-hidden="true" />
                {o.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal mx-auto flex max-w-7xl flex-col gap-10 px-2 py-24 sm:px-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="eyebrow">Evidence, openly shared</p>
            <p className="font-display mt-6 text-[clamp(4.5rem,10vw,7rem)] leading-none tracking-[-0.06em] tabular-nums">
              <CountUp value={99.4} decimals={1} srText="99.4%" />
              <span aria-hidden="true" className="text-[0.5em] tracking-[-0.03em]">%</span>
            </p>
            <p className="mt-6 text-[1.0625rem] leading-[1.7] text-ink-muted">
              of eyes that needed a specialist were caught (321 of 323) on 516 photos from IDRiD, an Indian dataset the model never
              saw. It over-refers on purpose: an extra visit costs less than an eye.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              Specificity 61.7%, AUC 0.984 on the same test. Reference point, not head-to-head: IDx-DR reported 87% sensitivity in
              its trial.
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-start gap-3 lg:items-end">
            <ArrowLink href={demoHref("health-worker")} plain>Try it as the health worker</ArrowLink>
            <QuietLink href="/performance">See the full results</QuietLink>
          </div>
        </div>
      </section>

      {/* 4 · Safety */}
      <section id="safety" className="scroll-mt-28 border-t border-white/[0.06]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_2fr]">
          <div>
            <p className="eyebrow">Safety</p>
            <h2 className="font-display mt-5 text-4xl leading-[1.1] sm:text-5xl">
              Built to
              <br />
              <span className="text-[#6b7178]">fail safe</span>
            </h2>
            <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-ink-muted">{DISCLAIMER.en}</p>
          </div>
          <dl className="grid gap-x-12 sm:grid-cols-2">
            {SAFETY.map(([t, d]) => (
              <div key={t} className="sd-alt border-t border-white/[0.07] py-6">
                <dt className="text-lg font-medium tracking-[-0.01em]">{t}</dt>
                <dd className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}
