import { projects, type Project } from "@/lib/data";

// GitHub allows 60 unauthenticated requests an hour, so cache the lookup.
async function repoHomepage(repo: string): Promise<string | undefined> {
  const res = await fetch(`https://api.github.com/repos/${repo}`, {
    headers: { Accept: "application/vnd.github+json" },
    next: { revalidate: 600 },
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) return undefined;
  const { homepage } = (await res.json()) as { homepage?: string | null };
  return homepage?.startsWith("https://") ? homepage : undefined;
}

/** Projects with `live` kept in sync with the repo's GitHub homepage field. */
export async function getProjects(): Promise<Project[]> {
  return Promise.all(
    projects.map(async (project) => {
      if (!project.liveFromRepo) return project;
      try {
        const url = await repoHomepage(project.liveFromRepo);
        if (url) return { ...project, live: url };
      } catch {
        // GitHub is unreachable: keep the link from data.ts.
      }
      return project;
    }),
  );
}
