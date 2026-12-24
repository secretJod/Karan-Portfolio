"use client";

import { clsx } from "clsx";
import { historyData, type HistoryItem } from "@/lib/data";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

function TimelineCard({ item, right }: { item: HistoryItem; right: boolean }) {
  const [open, setOpen] = useState(false);
  const hoverTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const detailsId = useId();
  // Cards with a lot to say also grow sideways, across the timeline.
  const wide = item.sections.length > 2;

  useEffect(() => () => clearTimeout(hoverTimer.current), []);

  return (
    // On desktop every row keeps the closed card's height, and overlaps the
    // previous row so left and right cards interlock. Rows ignore the pointer
    // because they cover the card above; only the card itself reacts.
    <div
      className={clsx(
        "relative pl-12 md:pl-0 pb-7 md:pb-0 md:h-72 md:pointer-events-none md:not-last:mb-[-7.5rem]",
        "transition-[z-index] duration-300",
        open ? "z-30" : "z-0",
      )}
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
          "relative z-20 flex flex-col p-5 rounded-lg border border-border bg-card text-left pointer-events-auto",
          "md:absolute md:top-0 md:min-h-72 transition-[width,box-shadow] duration-300 ease-out motion-reduce:transition-none",
          right ? "md:right-0" : "md:left-0",
          open && wide ? "md:w-[44rem]" : "md:w-[calc(50%-2rem)]",
          open && "shadow-2xl",
        )}
        initial={{ opacity: 0, x: right ? 50 : -50, scale: 0.9 }}
        whileInView={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true, margin: "-100px" }}
        onPointerEnter={(e) => {
          if (e.pointerType !== "mouse") return;
          // A short delay so cards don't open while scrolling past them.
          hoverTimer.current = setTimeout(() => setOpen(true), 120);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType !== "mouse") return;
          clearTimeout(hoverTimer.current);
          setOpen(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
      >
        <p className="text-sm text-muted-foreground">{item.date}</p>
        <h3 className="text-lg font-bold text-primary leading-snug">
          {item.title}
        </h3>
        <p className="text-sm font-semibold">{item.organization}</p>
        <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>

        <dl className="mt-auto pt-4 grid grid-cols-3 gap-3">
          {item.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end">
              <dt className="text-xs leading-tight text-muted-foreground">
                {s.label}
              </dt>
              <dd className="text-lg font-bold text-primary">{s.value}</dd>
            </div>
          ))}
        </dl>

        <button
          type="button"
          aria-expanded={open}
          aria-controls={detailsId}
          aria-label={`Details: ${item.title}`}
          onClick={(e) => {
            // With a mouse the card is already open from hovering, so a click
            // must not close it. Touch and keyboard toggle.
            const mouse =
              e.detail > 0 && window.matchMedia("(hover: hover)").matches;
            clearTimeout(hoverTimer.current);
            setOpen(mouse ? true : !open);
          }}
          className={clsx(
            "mt-3 inline-flex items-center gap-1 self-start rounded-sm text-sm font-medium text-primary cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring",
            // Closed: the whole card is the tap target.
            !open && "after:absolute after:inset-0",
          )}
        >
          {open ? "Less" : "Details"}
          <ChevronDown
            className={clsx(
              "w-4 h-4 transition-transform duration-300",
              open && "rotate-180",
            )}
          />
        </button>

        <div
          id={detailsId}
          inert={!open}
          className={clsx(
            "grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none",
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="overflow-hidden min-w-0">
            {/* Fixed width so the text doesn't rewrap while the card grows */}
            <div
              className={clsx(
                "mt-4 border-t border-border pt-4",
                wide && "md:w-[41.375rem]",
              )}
            >
              <div
                className={clsx("grid gap-x-8 gap-y-5", wide && "md:grid-cols-2")}
              >
                {item.sections.map((section) => (
                  <div key={section.heading}>
                    <h4 className="text-sm font-bold text-primary">
                      {section.heading}
                    </h4>
                    <ul className="mt-1.5 list-disc pl-4 space-y-1 text-sm text-muted-foreground">
                      {section.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {item.links && (
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 pb-1">
                  {item.links.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      {...(l.href.startsWith("http") && {
                        target: "_blank",
                        rel: "noopener noreferrer",
                      })}
                      className="inline-flex items-center gap-1 text-sm font-medium text-primary underline underline-offset-4"
                    >
                      {l.label} <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function History() {
  const containerRef = useRef(null);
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
      // Cards slide in from the side; clip so phones don't scroll sideways
      className="flex items-start justify-center min-h-screen overflow-x-clip"
    >
      <div className="flex flex-col items-center py-27 w-full">
        <div className="max-w-3xl text-center px-4 lg:px-0">
          <h2 className="text-5xl font-serif tracking-tight leading-tight mb-3">
            Career & Education
          </h2>
          <p className="text-lg text-muted-foreground mb-10">
            Work, open source, awards and study, newest first. Hover or tap
            a card for the full story.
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

          {historyData.map((item, index) => (
            <TimelineCard
              key={item.title}
              item={item}
              right={index % 2 === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
