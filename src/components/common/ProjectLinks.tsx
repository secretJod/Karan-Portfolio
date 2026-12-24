import { ExternalLink } from "lucide-react";
import {
  IconBrandAppleFilled,
  IconBrandGithub,
  IconBrandGooglePlay,
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { type Project } from "@/lib/data";
import { cn } from "@/lib/utils";

/** Labelled outbound links for a project. Renders nothing if it has none. */
export default function ProjectLinks({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  const links = [
    { href: project.live, label: "Live site", Icon: ExternalLink },
    { href: project.appStore, label: "App Store", Icon: IconBrandAppleFilled },
    { href: project.playStore, label: "Google Play", Icon: IconBrandGooglePlay },
    { href: project.github, label: "Source code", Icon: IconBrandGithub },
  ].filter((l) => l.href);

  if (links.length === 0) return null;

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {links.map(({ href, label, Icon }) => (
        <Button key={label} asChild variant="outline">
          <a href={href} target="_blank" rel="noopener noreferrer">
            <Icon className="w-4 h-4" /> {label}
          </a>
        </Button>
      ))}
    </div>
  );
}
