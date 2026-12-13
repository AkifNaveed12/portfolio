import type { ReactNode } from "react";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { LuDownload, LuMail } from "react-icons/lu";
import { CopyEmail } from "@/components/CopyEmail";
import { Header } from "@/components/Header";
import { Heatmap, type Day } from "@/components/Heatmap";
import { Hello } from "@/components/Hello";
import { Journey } from "@/components/Journey";
import { Approach } from "@/components/Approach";
import { AskAkif } from "@/components/AskAkif";
import { ResearchCard } from "@/components/Research";
import { HoverEffect } from "@/components/ui/card-hover-effect";
import { Hero } from "@/components/Hero";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { SideNav } from "@/components/SideNav";
import { Sessions } from "@/components/Sessions";
import { StackSection } from "@/components/StackSection";
import { Testimonials } from "@/components/Testimonials";
import { approach, awards, journey, projects, research, sessions, site, testimonials } from "@/content";
import snapshot from "@/data/contributions.json";

type Contributions = { total: { lastYear: number }; contributions: Day[] };

// Live GitHub data, refreshed daily; falls back to the committed snapshot.
async function getContributions(): Promise<Contributions> {
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${site.githubUser}?y=last`, {
      next: { revalidate: 86400 },
    });
    if (!res.ok) throw new Error(String(res.status));
    return await res.json();
  } catch {
    return snapshot as Contributions;
  }
}

function Section({ id, title, sub, wide, children }: { id: string; title: string; sub?: string; wide?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={`mx-auto w-full px-5 pt-20 sm:px-6 sm:pt-28 ${wide ? "max-w-[1040px]" : "max-w-[720px]"}`}>
      <h2 className="text-[26px] leading-tight font-semibold tracking-[-0.02em] sm:text-[30px]">{title}</h2>
      {sub && <p className="mt-1.5 text-muted">{sub}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}

const pillGhost =
  "flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-[15px] font-medium transition-colors hover:border-ink/30 hover:bg-card";

function Socials({ compact }: { compact?: boolean }) {
  const links = [
    { href: `mailto:${site.email}`, label: "Email", icon: LuMail },
    { href: site.whatsapp, label: "WhatsApp", icon: FaWhatsapp },
    { href: site.linkedin, label: "LinkedIn", icon: FaLinkedinIn },
    { href: site.github, label: "GitHub", icon: FaGithub },
  ];
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {links.map(({ href, label, icon: Icon }) => (
        <a
          key={label}
          href={href}
          {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
          aria-label={compact ? label : undefined}
          className={compact ? "grid size-10 place-items-center rounded-full border border-line bg-card text-ink transition-colors hover:bg-ink hover:text-white" : `${pillGhost} bg-card/80 backdrop-blur-sm`}
        >
          <Icon className="size-4" />
          {!compact && label}
        </a>
      ))}
      {!compact && (
        <a href={site.cv} download className="flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[15px] font-medium text-white hover:bg-black">
          CV <LuDownload className="size-4" />
        </a>
      )}
    </div>
  );
}

// schema.org Person, so search engines can show a profile card.
const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: site.short,
  url: site.url,
  image: `${site.url}/img/portrait-color.webp`,
  jobTitle: "AI & Full-stack Engineer",
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Wah Cantt", addressCountry: "PK" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "COMSATS University Islamabad, Wah Campus" },
  worksFor: { "@type": "Organization", name: "Looponics", url: site.agency },
  knowsAbout: ["Artificial Intelligence", "Machine Learning", "Full-stack development", "FastAPI", "React", "Next.js", "Python"],
  sameAs: [site.github, site.linkedin, site.agency],
};

export default async function Home() {
  const gh = await getContributions();

  return (
    <>
      <Header />
      <SideNav />
      <Hero contributions={gh.total.lastYear} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      <main className="overflow-x-clip">
        <Section id="projects" title="Selected work" sub="Hover a project to play it. Every one is live or has its code public." wide>
          <Heatmap days={gh.contributions} total={gh.total.lastYear} user={site.githubUser} />
          <ProjectShowcase projects={projects} />
        </Section>

        <section id="approach" className="pt-12 sm:pt-16">
          <Approach steps={approach} />
        </section>

        <Section id="research" title="Research" sub="Published work from my time as a research assistant. Hover the card, read the paper right here." wide>
          <ResearchCard r={research} />
        </Section>

        <Section id="journey" title="My Journey" sub="Where I work now, and how I got here." wide>
          <Journey items={journey} />
        </Section>

        <Section id="awards" title="Awards & Hackathons" sub="Hover a card; open one to see the certificate." wide>
          <HoverEffect items={awards} className="-mx-2" />
        </Section>

        <Section id="stack" title="What I work with" sub="Drag the ring, or hover a logo to see it in colour." wide>
          <StackSection />
        </Section>

        <Section id="sessions" title="Sessions I've led" sub="Teaching what I build: bootcamps, hackathon prep and career guidance for students." wide>
          <Sessions items={sessions} />
        </Section>

        <Section id="testimonials" title="What people say" sub="From a client, my research supervisor, my fellowship mentor and my internship." wide>
          <Testimonials items={testimonials} />
        </Section>

        <Section id="contact" title="Contact Me" sub="Hiring for a software or AI internship? Email or WhatsApp me and I'll reply within a day.">
          <Hello>
            <div className="flex flex-col items-center gap-3">
              <CopyEmail size="lg" />
              <Socials />
            </div>
          </Hello>
        </Section>
        <AskAkif />
      </main>

      <footer className="mx-auto mt-10 w-full max-w-[1100px] px-5 pt-5 pb-10 sm:px-6">
        <div className="flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-[13px] text-muted">© {gh.contributions.at(-1)?.date.slice(0, 4)} {site.name} · Built with Next.js, Motion &amp; GSAP</span>
          <Socials compact />
        </div>
      </footer>
    </>
  );
}
