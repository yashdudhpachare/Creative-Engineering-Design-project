"use client";

import { EnterGate } from "@/components/project/EnterGate";
import { ProjectChrome } from "@/components/project/ProjectChrome";
import { Chapter } from "@/components/project/Chapter";
import { Hero } from "@/components/sections/Hero";
import { CinematicQuote } from "@/components/sections/CinematicQuote";
import { StakeholderExplorer } from "@/components/sections/StakeholderExplorer";
import { SolutionsExperience } from "@/components/sections/SolutionsExperience";
import { ProcessJourney } from "@/components/sections/ProcessJourney";
import { CompetitiveBenchmark } from "@/components/sections/CompetitiveBenchmark";
import { Reveal } from "@/components/ui/Reveal";
import {
  context,
  problem,
  research,
  insights,
  requirements,
  concepts,
  systemThinking,
  impact,
  reflection,
  meta,
  competitive,
} from "@/data/case-study";
import { ArrowRight, Truck } from "lucide-react";

export function ProjectExperience() {
  return (
    <EnterGate>
      <ProjectChrome />
      <main className="project-root">
        <Hero />

        <Chapter id="context" label="Chapter 01" title={context.title}>
          <Reveal>
            <p className="max-w-2xl text-[17px] leading-relaxed text-[var(--text-muted)]">
              {context.body}
            </p>
            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {context.points.map((p) => (
                <li
                  key={p}
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-6 text-[14px] leading-relaxed text-[var(--text-muted)]"
                >
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </Chapter>

        <div id="problem">
          <CinematicQuote
            text={problem.quote.text}
            attribution={problem.quote.attribution}
          />
        </div>

        <Chapter label="Chapter 02" title={problem.title} dark>
          <div className="grid gap-5 md:grid-cols-3">
            {problem.clusters.map((c, i) => (
              <Reveal key={c.id} delay={i * 0.06}>
                <article className="h-full rounded-xl border border-[var(--border)] bg-[var(--bg)] p-6">
                  <h3
                    className="text-[18px] font-semibold"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {c.label}
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {c.pains.map((pain) => (
                      <li key={pain} className="text-[14px] text-[var(--text-muted)]">
                        {pain}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10">
            <div className="flex flex-wrap gap-2">
              {problem.shortlisted.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-[var(--border-soft)] px-3 py-1.5 text-[13px] text-[var(--text-muted)]"
                >
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
        </Chapter>

        <Chapter id="ecosystem" label="Chapter 03" title="Market ecosystem">
          <StakeholderExplorer />
        </Chapter>

        <Chapter id="research" label="Chapter 04" title={research.title}>
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="grid gap-3 sm:grid-cols-2">
              {research.methods.map((m, i) => (
                <Reveal key={m.name} delay={i * 0.04}>
                  <div className="rounded-xl border border-[var(--border)] p-4">
                    <p className="text-[14px] font-medium">{m.name}</p>
                    <p className="mt-1 text-[13px] text-[var(--text-muted)]">{m.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="space-y-4">
              {research.personas.map((p, i) => (
                <Reveal key={p.name} delay={i * 0.1}>
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-6">
                    <p
                      className="text-[20px] font-semibold"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {p.name}
                    </p>
                    <p className="mt-1 text-[12px] text-[var(--accent-soft)]">{p.role}</p>
                    <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-muted)]">
                      {p.insight}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Chapter>

        <Chapter id="insights" label="Chapter 05" title={insights.title} dark>
          <div className="grid gap-5 md:grid-cols-2">
            {insights.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <article className="rounded-xl border border-[var(--border)] p-6">
                  <h3
                    className="text-[18px] font-semibold"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-muted)]">
                    {item.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </Chapter>

        <Chapter id="requirements" label="Chapter 06" title={requirements.title}>
          <Reveal>
            <p className="max-w-2xl text-[16px] text-[var(--text-muted)]">{requirements.intro}</p>
          </Reveal>
          <div className="mt-10 overflow-x-auto rounded-xl border border-[var(--border)]">
            <table className="w-full min-w-[520px] text-left text-[13px]">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--bg-card)]">
                  <th className="px-4 py-3">Metric</th>
                  <th className="px-4 py-3">Target</th>
                  <th className="px-4 py-3">Priority</th>
                </tr>
              </thead>
              <tbody>
                {requirements.metrics.map((m) => (
                  <tr key={m.label} className="border-b border-[var(--border)] last:border-0">
                    <td className="px-4 py-3 text-[var(--text-muted)]">{m.label}</td>
                    <td className="px-4 py-3 font-mono text-[12px] text-[var(--accent-soft)]">
                      {m.ideal}
                    </td>
                    <td className="px-4 py-3 text-[var(--text-dim)]">#{m.rank}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Reveal className="mt-12">
            <p
              className="mb-6 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-dim)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {competitive.title}
            </p>
            <CompetitiveBenchmark />
          </Reveal>
        </Chapter>

        <Chapter id="solutions" label="Chapter 07" title={concepts.title} dark>
          <SolutionsExperience />
        </Chapter>

        <Chapter id="process" label="Chapter 08" title="Full process — six decks">
          <ProcessJourney />
        </Chapter>

        <Chapter id="system" label="Chapter 09" title={systemThinking.title} dark>
          <Reveal>
            <p className="max-w-2xl text-[16px] text-[var(--text-muted)]">{systemThinking.body}</p>
          </Reveal>
          <Reveal className="mt-12">
            <div className="flex flex-col gap-3 md:flex-row">
              {systemThinking.flow.map((step, i) => (
                <div key={step} className="flex flex-1 items-center gap-2">
                  <div className="flex-1 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
                    <span className="font-mono text-[10px] text-[var(--text-dim)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="mt-2 text-[14px] font-medium">{step}</p>
                  </div>
                  {i < systemThinking.flow.length - 1 && (
                    <Truck className="hidden h-4 w-4 shrink-0 text-[var(--text-dim)] md:block" />
                  )}
                </div>
              ))}
            </div>
            <p className="mt-8 text-[14px] italic text-[var(--accent-soft)]">{systemThinking.note}</p>
          </Reveal>
        </Chapter>

        <Chapter id="close" label="Chapter 10" title={impact.title}>
          <div className="grid gap-12 lg:grid-cols-2">
            <ul className="space-y-4">
              {impact.items.map((item, i) => (
                <Reveal key={item} delay={i * 0.05}>
                  <li className="flex gap-3 text-[15px] text-[var(--text-muted)]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    {item}
                  </li>
                </Reveal>
              ))}
            </ul>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-dim)]">
                Future scope
              </p>
              <ul className="mt-4 space-y-3">
                {impact.future.map((f) => (
                  <li
                    key={f}
                    className="rounded-lg border border-[var(--border)] px-4 py-3 text-[14px] text-[var(--text-muted)]"
                  >
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Reveal className="mt-20 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-8 md:p-12">
            <h3
              className="text-[24px] font-semibold"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {reflection.title}
            </h3>
            <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[var(--text-muted)]">
              {reflection.body}
            </p>
            <ul className="mt-6 space-y-2">
              {reflection.learnings.map((l) => (
                <li key={l} className="text-[14px] text-[var(--text-dim)]">
                  {l}
                </li>
              ))}
            </ul>
          </Reveal>

          <footer className="mt-24 border-t border-[var(--border)] pt-12">
            <p
              className="text-[22px] font-semibold"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Yash Dudhpachare
            </p>
            <p className="mt-2 text-[13px] text-[var(--text-dim)]">
              {meta.role} · {meta.course}
            </p>
            <p className="mt-6 flex items-center gap-2 text-[12px] text-[var(--text-dim)]">
              <ArrowRight className="h-3 w-3" aria-hidden />
              Live project experience · Full case depth
            </p>
          </footer>
        </Chapter>
      </main>
    </EnterGate>
  );
}
