import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import TechBadge from "@/components/common/TechBadge";
import ProjectLinks from "@/components/common/ProjectLinks";
import { Button } from "@/components/ui/button";
import { caseStudies } from "@/lib/case-studies";
import { projects } from "@/lib/data";
import { getProjects } from "@/lib/live-links";

// Refresh live links from GitHub every 10 minutes
export const revalidate = 600;
export const dynamicParams = false;

const categoryLabels = {
  work: "Work at Jain Irrigation Systems",
  personal: "Personal project",
  hackathon: "Hackathon project",
};

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const title = `${project.title} - Karan Upadhyay`;
  const description = caseStudies[slug].tagline;
  return {
    title,
    description,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      type: "article",
      url: `/projects/${slug}`,
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-16">
      <h2 className="text-3xl font-serif tracking-tight mb-6">{title}</h2>
      {children}
    </section>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const all = await getProjects();
  const index = all.findIndex((p) => p.slug === slug);
  const project = all[index];
  const study = caseStudies[slug];
  if (!project || !study) notFound();
  const next = all[(index + 1) % all.length];

  return (
    <article className="w-full max-w-5xl mx-auto px-6 xl:px-0 pt-28 pb-20">
      <Link href="/projects">
        <Button variant="outline" className="flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          All Projects
        </Button>
      </Link>

      <header className="mt-10 grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-sm text-muted-foreground">
            {categoryLabels[project.category]}
          </p>
          <h1 className="mt-2 text-4xl lg:text-5xl font-serif tracking-tight leading-tight">
            {project.title.replace(" (Work)", "")}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">{study.tagline}</p>
          <ProjectLinks project={project} className="mt-6" />
        </div>
        <Image
          src={project.image}
          alt={project.title}
          width={1200}
          height={675}
          priority
          className="w-full aspect-video object-cover rounded-2xl border border-border shadow-sm"
        />
      </header>

      <dl className="mt-12 grid grid-cols-2 md:grid-flow-col md:auto-cols-fr md:grid-cols-none gap-4">
        {study.results.map((r) => (
          <div
            key={r.label}
            className="flex flex-col-reverse justify-end rounded-lg border border-border bg-card p-5"
          >
            <dt className="mt-1 text-sm text-muted-foreground">{r.label}</dt>
            <dd className="text-2xl font-bold text-primary">{r.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-16 grid gap-10 md:grid-cols-3">
        <div className="md:col-span-2">
          <h2 className="text-3xl font-serif tracking-tight mb-4">
            The problem
          </h2>
          <p className="text-lg text-muted-foreground">{study.problem}</p>
        </div>
        <dl className="space-y-5 md:border-l md:border-border md:pl-8">
          <div>
            <dt className="font-bold text-primary">My role</dt>
            <dd className="mt-1 text-muted-foreground">{study.role}</dd>
          </div>
          <div>
            <dt className="font-bold text-primary">Status</dt>
            <dd className="mt-1 text-muted-foreground">{study.status}</dd>
          </div>
        </dl>
      </div>

      <Section title="How it works">
        <ol className="relative space-y-6 before:absolute before:left-4 before:top-2 before:bottom-2 before:w-1 before:-translate-x-1/2 before:rounded-full before:bg-gradient-to-b before:from-blue-500 before:via-purple-500 before:to-orange-500 before:opacity-80">
          {study.architecture.map((step, i) => (
            <li key={step.label} className="relative pl-14">
              <span className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 text-sm font-bold text-white">
                {i + 1}
              </span>
              <h3 className="text-lg font-bold text-primary">{step.label}</h3>
              <p className="text-muted-foreground">{step.detail}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="What I built">
        <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
          {study.features.map((f) => (
            <div key={f.title}>
              <h3 className="text-lg font-bold text-primary">{f.title}</h3>
              <p className="mt-1 text-muted-foreground">{f.detail}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Hard problems, solved">
        <div className="space-y-5">
          {study.challenges.map((c) => (
            <div
              key={c.title}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <h3 className="text-xl font-bold text-primary">{c.title}</h3>
              <div className="mt-4 grid gap-6 md:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold">Problem</p>
                  <p className="mt-1 text-muted-foreground">{c.problem}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold">Solution</p>
                  <p className="mt-1 text-muted-foreground">{c.solution}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Built with">
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <TechBadge key={tech} tech={tech} />
          ))}
        </div>
      </Section>

      <Link
        href={`/projects/${next.slug}`}
        className="group mt-20 flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6 hover:shadow-lg transition-shadow"
      >
        <span>
          <span className="text-sm text-muted-foreground">Next project</span>
          <span className="block text-xl font-bold text-primary">
            {next.title}
          </span>
        </span>
        <ArrowRight className="w-6 h-6 shrink-0 transition-transform group-hover:translate-x-1" />
      </Link>
    </article>
  );
}
