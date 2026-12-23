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

async function isUp(url: string): Promise<boolean> {
  const res = await fetch(url, {
    next: { revalidate: 600 },
    signal: AbortSignal.timeout(5000),
  });
  return res.ok;
}

/** Projects with `live` filled in for repos whose public URL is currently up. */
export async function getProjects(): Promise<Project[]> {
  return Promise.all(
    projects.map(async (project) => {
      if (!project.liveFromRepo) return project;
      try {
        const url = await repoHomepage(project.liveFromRepo);
        if (url && (await isUp(url))) return { ...project, live: url };
      } catch {
        // GitHub or the site is unreachable: show the card without a live link.
      }
      return project;
    }),
  );
}
