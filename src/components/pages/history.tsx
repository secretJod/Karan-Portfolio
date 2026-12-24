"use client";

import { clsx } from "clsx";
import { historyData, type HistoryItem } from "@/lib/data";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

function Stats({ stats }: { stats: HistoryItem["stats"] }) {
  return (
    <dl className="grid grid-cols-3 gap-3">
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col-reverse justify-end">
          <dt className="text-xs leading-tight text-muted-foreground">
            {s.label}
          </dt>
          <dd className="text-lg font-bold text-primary">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function History() {
  const containerRef = useRef(null);
  const [selected, setSelected] = useState<HistoryItem | null>(null);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const timelineHeight = useTransform(
    scrollYProgress,
    [0.2, 1],
    ["0%", "100%"],
  );

  return (
    <section
      id="career" // This matches the link in your navbar
      className="flex items-start justify-center min-h-screen"
    >
      <div className="flex flex-col items-center py-27 w-full">
        <div className="max-w-3xl text-center px-4 lg:px-0">
          <h2 className="text-5xl font-serif tracking-tight leading-tight mb-3">
            Career & Education
          </h2>
          <p className="text-lg text-muted-foreground mb-10">
            Work, open source, awards and study, newest first. Open a card for
            the full story.
          </p>
        </div>

        <div
          ref={containerRef}
          className="relative w-full max-w-5xl mx-auto p-4"
        >
          {/* Dedicated Timeline Line */}
          <div className="absolute top-0 h-full left-8 md:left-1/2 md:-translate-x-1/2 flex items-center justify-center">
            <motion.div
              className="absolute top-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-orange-500 rounded-full opacity-80"
              style={{ height: timelineHeight }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-blue-400 via-purple-400 to-orange-400 rounded-full animate-pulse blur-sm scale-100 opacity-60" />
            </motion.div>
          </div>

          {/* Every card is the same height. On desktop each row overlaps the
              previous one so left and right cards interlock. The wrappers
              ignore the pointer because they cover the card above. */}
          {historyData.map((item, index) => {
            const right = index % 2 === 0;
            return (
              <div
                key={item.title}
                className="relative pl-12 md:pl-0 pb-7 md:pb-0 md:pointer-events-none md:not-last:mb-[-7.5rem]"
              >
                {/* Icon Container */}
                <div className="absolute top-4 left-4 md:left-1/2 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center -translate-x-1/2 z-10">
                  <item.icon className="w-4 h-4 text-white" />
                </div>
                {/* Connector from the icon to its card */}
                <div
                  className={clsx(
                    "hidden md:block absolute top-8 h-px w-8 bg-border",
                    right ? "left-1/2" : "right-1/2",
                  )}
                />

                <motion.article
                  className={clsx(
                    "relative flex flex-col p-5 rounded-lg border border-border bg-card w-full text-left md:h-72 pointer-events-auto",
                    "transition-shadow hover:shadow-lg focus-within:ring-2 focus-within:ring-ring",
                    "md:w-[calc(50%-2rem)]",
                    right ? "md:ml-auto" : "md:mr-auto",
                  )}
                  initial={{ opacity: 0, x: right ? 50 : -50, scale: 0.9 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  viewport={{ once: true, margin: "-100px" }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                >
                  <p className="text-sm text-muted-foreground">{item.date}</p>
                  <h3 className="text-lg font-bold text-primary leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm font-semibold">{item.organization}</p>
                  <p className="mt-2 text-sm text-muted-foreground md:line-clamp-3">
                    {item.description}
                  </p>
                  <div className="mt-auto pt-4">
                    <Stats stats={item.stats} />
                    <button
                      type="button"
                      onClick={() => {
                        setSelected(item);
                        setOpen(true);
                      }}
                      aria-label={`View details: ${item.title}`}
                      // The ::after makes the whole card clickable
                      className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary underline-offset-4 hover:underline outline-none after:absolute after:inset-0 cursor-pointer"
                    >
                      View details <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.article>
              </div>
            );
          })}
        </div>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent className="w-full sm:max-w-xl overflow-y-auto gap-0 pb-10">
          {selected && (
            <>
              <SheetHeader className="p-6 pb-4 text-left">
                <p className="text-sm text-muted-foreground">{selected.date}</p>
                <SheetTitle className="text-3xl font-serif tracking-tight leading-tight">
                  {selected.title}
                </SheetTitle>
                <p className="font-semibold">{selected.organization}</p>
                <SheetDescription className="text-base">
                  {selected.description}
                </SheetDescription>
              </SheetHeader>
              <div className="px-6 space-y-8">
                <div className="rounded-lg border border-border bg-muted/40 p-4">
                  <Stats stats={selected.stats} />
                </div>
                {selected.sections.map((section) => (
                  <div key={section.heading}>
                    <h4 className="text-lg font-bold text-primary">
                      {section.heading}
                    </h4>
                    <ul className="mt-2 list-disc pl-5 space-y-2 text-muted-foreground">
                      {section.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                ))}
                {selected.links && (
                  <div className="flex flex-wrap gap-2">
                    {selected.links.map((l) => (
                      <Link
                        key={l.href}
                        href={l.href}
                        {...(l.href.startsWith("http") && {
                          target: "_blank",
                          rel: "noopener noreferrer",
                        })}
                        className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-2 text-sm hover:bg-accent transition-colors"
                      >
                        {l.label} <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </section>
  );
}
