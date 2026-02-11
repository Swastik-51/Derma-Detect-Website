"use client";

import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import DemoCard from "@/components/DemoCard";
import ResultsTable from "@/components/ResultsTable";
import Section from "@/components/Section";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { BackgroundBeams } from "@/components/ui/background-beams";
import FlowGradientHeroSection from "@/components/ui/flow-gradient-hero-section";
import { Particles } from "@/components/ui/particles";
import { GlowCard } from "@/components/ui/spotlight-card";
import {
  contributions,
  heroHeadlines,
  heroSubheads,
  limitations,
  methodSteps,
  positioningOneLine
} from "@/lib/content";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-[color:var(--text)]">
      <main className="flex w-full flex-col gap-16 pb-20">
        <section className="relative left-1/2 right-1/2 -mx-[50vw] isolate w-screen overflow-hidden bg-black">
          <FlowGradientHeroSection className="opacity-100" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-black/35 to-black/75" />

          <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center justify-center px-6 py-20 text-center sm:px-10">
            <p className="label mb-5">DermaDetect</p>
            <h1 className="font-zalando-expanded text-5xl font-medium tracking-[-0.03em] sm:text-6xl md:text-7xl">
              DermaDetect
            </h1>
            <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
              AI-assisted skin lesion screening
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <button
                className="btn-primary"
                onClick={() =>
                  document
                    .getElementById("research-overview")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" })
                }
              >
                View research overview
              </button>
              <button
                className="btn-secondary border-white/30 bg-black/30 text-white hover:bg-white/10"
                onClick={() =>
                  document
                    .getElementById("demo-section")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" })
                }
              >
                Explore demo
              </button>
            </div>
          </div>
        </section>

        <section className="relative left-1/2 right-1/2 -mx-[50vw] w-screen bg-black">
          <Particles
            className="absolute inset-0 z-0 opacity-85"
            quantity={170}
            staticity={40}
            ease={60}
            size={1.15}
            color="#ffffff"
            refresh
          />
          <div className="relative mx-auto w-full max-w-6xl px-6">
            <div className="relative z-10 grid w-full gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-stretch">
            <div className="flex h-full flex-col gap-5 rounded-3xl border border-[color:var(--border)] bg-[color:var(--card)]/90 p-6 backdrop-blur-sm">
            <p className="label">Project overview</p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {heroHeadlines[0]}
            </h2>
            <p className="text-base text-[color:var(--muted)]">{heroSubheads[0]}</p>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs uppercase tracking-[0.16em] text-[color:var(--muted)]">
                  Validation
                </p>
                <p className="mt-2 text-xl font-semibold">~84%</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs uppercase tracking-[0.16em] text-[color:var(--muted)]">
                  Model size
                </p>
                <p className="mt-2 text-xl font-semibold">~19 MB</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs uppercase tracking-[0.16em] text-[color:var(--muted)]">
                  Encoder
                </p>
                <p className="mt-2 text-xl font-semibold">8 layers</p>
              </div>
            </div>
            <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--card-soft)]/90 p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--muted)]">
                Positioning
              </p>
              <p className="mt-3 text-sm">{positioningOneLine}</p>
            </div>
            </div>
            <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-[color:var(--border)] bg-[color:var(--card-soft)]/90 p-6 backdrop-blur-sm">
              <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--muted)]">
                Abstract at a glance
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[color:var(--muted)]">
                DermaDetect is a preliminary skin lesion screening system focused on practical deployment, not only model accuracy.
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[color:var(--muted)]">
                {[
                  "Compares transfer-learned CNN baselines against a custom hybrid CNN-ViT architecture.",
                  "Uses four CNN blocks (32 -> 64 -> 128 -> 256) plus an 8-layer Transformer encoder.",
                  "Internal results: MobileNetV3 ~81% at ~32 MB with overfitting; hybrid ~84% at ~19 MB with minimal overfitting.",
                  "Frontend highlights confidence, top probabilities, and a clear non-diagnostic safety disclaimer.",
                  "A research paper documenting the hybrid architecture and findings is currently being authored."
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-[0.6rem] inline-block h-1.5 w-1.5 rounded-full bg-white/55" />
                    <span className="text-[color:var(--muted)]">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-auto pt-4 text-xs text-[color:var(--muted)]">
                Detailed methodology and evidence continue below.
              </p>
            </div>
            </div>
          </div>
        </section>

        <div className="relative left-1/2 right-1/2 -mx-[50vw] w-screen overflow-hidden bg-black">
          <BackgroundBeams className="absolute inset-0 z-0 opacity-60" />
          <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-12">
            <Section
              eyebrow="Research framing"
              title="Core contributions"
              description="Research-first outputs, grounded only in verified project facts."
              className="scroll-mt-24"
              id="research-overview"
            >
              <div className="grid gap-4 md:grid-cols-2">
                {contributions.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm text-white/70 shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.05]"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </Section>
          </div>
        </div>

        <div className="relative left-1/2 right-1/2 -mx-[50vw] w-screen bg-black">
          <div className="mx-auto w-full max-w-6xl px-6 py-12">
            <Section
              eyebrow="Pipeline"
              title="Method overview"
              description="A compact pipeline aligned to model selection and deployment."
            >
              <div className="grid gap-4 md:grid-cols-5">
                {methodSteps.map((step, index) => (
                  <GlowCard
                    key={step}
                    customSize
                    glowColor="blue"
                    className="w-full bg-transparent text-sm"
                  >
                    <div>
                      <p className="text-xs text-[color:var(--muted)]">
                        Step {index + 1}
                      </p>
                      <p className="mt-2 font-semibold text-white">{step}</p>
                    </div>
                  </GlowCard>
                ))}
              </div>
            </Section>

            <div className="h-10" />

            <Section
              eyebrow="Architecture"
              title="Hybrid CNN-ViT system design"
              description="Local feature extraction paired with global lesion reasoning."
            >
              <ArchitectureDiagram />
            </Section>
          </div>
        </div>

        <div className="relative left-1/2 right-1/2 -mx-[50vw] w-screen bg-black -mt-16 -mb-16">
          <div className="mx-auto w-full max-w-6xl px-6 py-12">
            <Section
              eyebrow="Experimental findings"
              title="Internal evaluation snapshot"
              description="Only verified metrics are shown."
            >
              <ResultsTable />
            </Section>
          </div>
        </div>

        <div className="relative left-1/2 right-1/2 -mx-[50vw] w-screen bg-black">
          <div className="pointer-events-none absolute inset-0 opacity-40">
            <BackgroundPaths
              className="min-h-0 h-full bg-transparent"
              showContent={false}
              strokeClassName="text-white"
            />
          </div>
          <div className="relative mx-auto w-full max-w-6xl px-6 py-12">
            <Section
              className="scroll-mt-24"
              id="demo-section"
              eyebrow="Demo"
              title="AI-assisted skin lesion screening"
              description="Upload an image to see a mock inference response."
            >
              <DemoCard />
            </Section>
          </div>
        </div>

        <div className="mx-auto w-full max-w-6xl px-6">
          <Section
            eyebrow="Limitations"
            title="Limitations & ongoing work"
            description="Research honesty and safety guardrails."
          >
            <div className="relative overflow-hidden rounded-3xl border border-[color:var(--border)] bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <div className="pointer-events-none absolute -left-16 -top-20 h-52 w-52 rounded-full bg-white/[0.06] blur-3xl" />
              <div className="relative z-10 grid gap-4 md:grid-cols-3">
                {limitations.map((item, index) => (
                  <article
                    key={item}
                    className="rounded-2xl border border-white/10 bg-black/35 p-4 backdrop-blur"
                  >
                    <p className="text-[11px] uppercase tracking-[0.22em] text-white/60">
                      0{index + 1}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-white/85">
                      {item}
                    </p>
                  </article>
                ))}
              </div>
              <p className="relative z-10 mt-5 rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-xs leading-relaxed text-[color:var(--muted)]">
                This tool provides AI-assisted screening guidance and is not a
                medical diagnosis. Always consult a qualified dermatologist for
                clinical decisions.
              </p>
            </div>
          </Section>
        </div>

        <footer className="relative left-1/2 right-1/2 -mx-[50vw] mt-4 w-screen border-t border-white/10 bg-black/70 backdrop-blur">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 py-6 text-xs text-[color:var(--muted)] sm:flex-row sm:items-center sm:justify-between">
            <p>DermaDetect</p>
            <p>AI-assisted skin lesion screening</p>
            <p>Guidance only - not a medical diagnosis.</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
