"use client";
import { useRef, useState } from "react";
import { ZoomIn, X } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/lib/projects";

/**
 * Real screenshots only, shown at their own proportions on a quiet surface.
 * Projects without public screenshots show their execution path instead.
 */
export function ProjectVisual({
  project,
  sizes,
  priority = false,
  phones = 3,
}: {
  project: Project;
  sizes: string;
  priority?: boolean;
  phones?: number;
}) {
  const screens = project.screens ?? [];
  const phoneScreens = screens.filter((s) => s.kind === "phone");
  const desktop = screens.find((s) => s.kind === "desktop");

  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  const visible = desktop ? [desktop] : phoneScreens.slice(0, phones);
  if (visible.length) {
    const selected = visible[active];
    return (
      <figure>
        <div className={"studio " + project.slug}>
          {visible.map((s, i) => (
            <button
              key={s.src}
              aria-label={"Enlarge " + s.alt}
              onClick={() => {
                setActive(i);
                dialog.current?.showModal();
              }}
              className={desktop ? "monitor" : "handset"}
            >
              <Image
                src={s.src}
                alt={s.alt}
                width={s.width}
                height={s.height}
                sizes={desktop ? sizes : "(max-width:800px) 65vw, 340px"}
                priority={priority && i === 0}
              />
              <ZoomIn size={20} />
            </button>
          ))}
        </div>
        <figcaption className="mt-3 text-sm text-mute">
          {project.screenNote ?? selected.caption}
        </figcaption>
        <dialog
          ref={dialog}
          className="studio-dialog"
          onClick={() => dialog.current?.close()}
        >
          <button aria-label="Close image">
            <X />
          </button>
          <Image
            src={selected.src}
            alt={selected.alt}
            width={selected.width}
            height={selected.height}
            unoptimized
          />
        </dialog>
      </figure>
    );
  }
  return (
    <figure className="m-0">
      <ExecutionPath steps={project.flows} />
      {project.screenNote ? (
        <figcaption className="mt-2 text-[12px] text-mute">
          {project.screenNote}
        </figcaption>
      ) : null}
    </figure>
  );
}

/** A connected node path (n8n-style) for products without public screenshots. */
export function ExecutionPath({ steps }: { steps: string[] }) {
  return (
    <ol
      className="relative grid gap-3 rounded-2xl bg-obsidian p-6 text-paper sm:grid-cols-2 sm:p-8"
      aria-label="Execution path"
    >
      {steps.map((step, i) => (
        <li
          key={step}
          className="relative flex items-center gap-3 rounded-xl border border-paper/15 bg-paper/[0.04] px-4 py-3"
        >
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-paper/10 font-mono text-[11px] text-signal">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="text-[14px]">{step}</span>
        </li>
      ))}
    </ol>
  );
}
