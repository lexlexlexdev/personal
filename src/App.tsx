import { type ReactNode, useEffect, useState } from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { experience, metrics, profile, skills } from "@/data/cv";

function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="sun-shadow" />
      <div className="caustic-light caustic-light-a" aria-hidden="true" />
      <div className="caustic-light caustic-light-b" aria-hidden="true" />
      <div className="sun-dust" aria-hidden="true" />
      <div className="paper-grain" aria-hidden="true" />
      <div className="dot-grid absolute inset-0 opacity-25" />
    </div>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow?: string; title: string }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4 border-b border-foreground pb-3">
      <div>
        {eyebrow ? <p className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-muted-foreground">{eyebrow}</p> : null}
        <h2 className={eyebrow ? "mt-2 font-display text-3xl uppercase leading-none md:text-5xl" : "font-display text-3xl uppercase leading-none md:text-5xl"}>{title}</h2>
      </div>
      <span className="hidden font-mono text-xs uppercase tracking-[0.3em] md:block">● ● ●</span>
    </div>
  );
}

function MetricCard({ value, label }: { value: string; label: string }) {
  return (
    <Card className="group min-h-36 p-4 transition-transform hover:-translate-y-1 hover:shadow-brutalSm">
      <p className="break-words font-display text-2xl uppercase leading-none tracking-[-0.04em] sm:text-3xl md:text-4xl lg:text-[2.75rem]">{value}</p>
      <p className="mt-5 max-w-40 font-mono text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">{label}</p>
    </Card>
  );
}

function SkillGroup({ group, items }: { group: string; items: string[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{group}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className="border border-foreground bg-background px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.12em]">
            {item}
          </span>
        ))}
      </CardContent>
    </Card>
  );
}

function formatWorkDuration(startDate: string, endDate: string | null, now: Date) {
  const start = new Date(startDate);
  const end = endDate ? new Date(endDate) : now;
  const totalMonths = Math.max(0, (end.getFullYear() - start.getFullYear()) * 12 + end.getMonth() - start.getMonth());
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const days = 0;

  if (endDate) {
    return `${years}y ${months}m ${days}d`;
  }

  const hours = end.getHours();
  const minutes = end.getMinutes();
  const seconds = end.getSeconds();
  return `${years}y ${months}m ${days}d ${hours}h ${minutes}m ${seconds}s`;
}

function ExperienceItem({ item, index, now }: { item: (typeof experience)[number]; index: number; now: Date }) {
  return (
    <article className={`grid gap-6 border-foreground md:grid-cols-[12rem_1fr] md:gap-14 lg:gap-20 ${index === 0 ? "pb-8 pt-0" : "border-t py-8"}`}>
      <div className="flex flex-col font-mono text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
        <p>{String(index + 1).padStart(2, "0")}</p>
        <p className="mt-3">{item.period}</p>
        <p className="mt-1">{item.mode}</p>
        <p className="mt-6 text-[10px] leading-4 tracking-[0.16em] md:mt-auto">
          <span className="block">Worked</span>
          <span className="mt-1 block normal-case">{formatWorkDuration(item.startDate, item.endDate, now)}</span>
        </p>
      </div>
      <div>
        <h3 className="font-display text-3xl uppercase leading-none">{item.company}</h3>
        <p className="mt-2 font-mono text-sm font-bold uppercase tracking-[0.16em]">{item.role}</p>
        <ul className="readable-copy mt-5 grid gap-3 text-sm leading-7 md:text-base">
          {item.points.map((point) => (
            <li key={point} className="flex gap-3">
              <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function CopyContact({ icon, value }: { icon: ReactNode; value: string }) {
  const [copied, setCopied] = useState(false);

  async function copyValue() {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  }

  return (
    <button
      type="button"
      onClick={copyValue}
      className="group flex w-full min-w-0 items-center gap-3 text-left transition-colors hover:text-accent"
      aria-label={`Copy ${value}`}
    >
      <span className="shrink-0">{icon}</span>
      <span className="min-w-0 break-all">{value}</span>
      <span
        className={`shrink-0 whitespace-nowrap border border-foreground bg-background px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-foreground shadow-brutalSm transition-opacity group-hover:opacity-100 ${
          copied ? "opacity-100" : "opacity-0"
        }`}
      >
        {copied ? "Copied!" : "Copy"}
      </span>
    </button>
  );
}

export default function App() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-background text-foreground">
      <AmbientBackground />
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 font-mono text-xs font-bold uppercase tracking-[0.2em] md:px-8">
        <a href="#top" className="border border-foreground bg-background px-3 py-2 transition-transform hover:-translate-y-1 hover:shadow-brutalSm">lexlexlex is a dev</a>
        <nav className="hidden gap-6 md:flex">
          <a href="#work" className="transition-colors hover:text-accent">Work</a>
          <a href="#skills" className="transition-colors hover:text-accent">Stack</a>
          <a href="#contact" className="transition-colors hover:text-accent">Contact</a>
        </nav>
      </header>

      <section id="top" className="relative z-10 mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-10 md:grid-cols-[1.1fr_0.9fr] md:gap-16 md:px-8 md:pb-24 md:pt-20">
        <div>
          <h1 className="font-display text-[18vw] uppercase leading-[0.78] tracking-[-0.08em] md:text-[10.5rem]">
            Kim<br />Alex
          </h1>
          <p className="mt-10 max-w-3xl font-mono text-base font-bold uppercase leading-8 tracking-[0.18em] text-muted-foreground md:mt-12 md:text-xl md:tracking-[0.22em]">React · Next.js · TypeScript</p>
          <div className="mt-10 flex flex-wrap gap-4 md:mt-12">
            <Button asChild><a href={`mailto:${profile.email}`}>Hire me <Mail className="ml-2 h-4 w-4" /></a></Button>
            <Button asChild variant="ghost"><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight className="ml-2 h-4 w-4" /></a></Button>
          </div>
        </div>

        <aside className="relative border border-foreground bg-card p-5 shadow-brutal md:mt-10">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">Current position</p>
          <h2 className="mt-5 font-display text-5xl uppercase leading-none">{profile.role}</h2>
          <div className="mt-8 grid gap-4 font-mono text-sm font-bold uppercase tracking-[0.12em]">
            <p className="flex items-center gap-3"><MapPin className="h-4 w-4" />{profile.location}</p>
            <CopyContact icon={<Mail className="h-4 w-4" />} value={profile.email} />
            <CopyContact icon={<Phone className="h-4 w-4" />} value={profile.phone} />
          </div>
        </aside>
      </section>

      <section className="relative z-10 mx-auto grid max-w-7xl grid-cols-2 gap-4 px-5 md:grid-cols-4 md:px-8">
        {metrics.map((metric) => <MetricCard key={metric.label} {...metric} />)}
      </section>

      <section id="work" className="relative z-10 mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <SectionTitle title="Experience" />
        {experience.map((item, index) => <ExperienceItem key={item.company} item={item} index={index} now={now} />)}
      </section>

      <section id="skills" className="relative z-10 mx-auto max-w-7xl px-5 pb-20 md:px-8 md:pb-28">
        <SectionTitle title="Technical stack" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill) => <SkillGroup key={skill.group} {...skill} />)}
        </div>
      </section>

      <footer id="contact" className="relative z-10 border-t border-foreground bg-foreground px-5 py-12 text-background md:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-center">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-display text-5xl uppercase leading-none transition-colors hover:text-accent md:text-7xl"
          >
            Read again?
          </button>
        </div>
      </footer>
    </main>
  );
}
