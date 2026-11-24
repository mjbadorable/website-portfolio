"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import type { RecentProject } from "@/data/showcase";

// Card preview that opens the full screenshot in a native <dialog>: focus is
// trapped, Esc closes it, and a click on the dimmed area outside the panel closes
// it too. Fades use CSS transitions, which the Motion toggle switches off.
export function ProjectDashboardPreview({ project }: { project: RecentProject }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  // Keep the page behind the dialog from scrolling.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = prev;
    };
  }, [open]);

  function show() {
    setOpen(true);
    dialogRef.current?.showModal();
  }

  return (
    <div className="aspect-[16/10] w-full overflow-hidden border-b border-line bg-sunken p-2.5 sm:p-3">
      <button
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        aria-label={`Inspect full view of the ${project.title} dashboard`}
        className="group/preview relative block h-full w-full cursor-zoom-in rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <span className="relative block h-full w-full overflow-hidden rounded-lg border border-line bg-canvas shadow-[inset_0_1px_0_0_var(--highlight)]">
          <Image
            src={project.image}
            alt=""
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-contain object-center"
          />
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-xs text-fg opacity-0 shadow-[inset_0_1px_0_0_var(--highlight)] transition-opacity duration-200 group-hover/preview:opacity-100 group-focus-visible/preview:opacity-100 pointer-coarse:opacity-100"
        >
          <Maximize2 className="size-3" />
          Inspect full view
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label={`${project.title} dashboard, full view`}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none bg-canvas/85 p-4 text-fg opacity-100 backdrop-blur-sm transition-opacity duration-200 backdrop:bg-transparent starting:open:opacity-0 sm:p-8"
      >
        <div className="mx-auto flex max-h-full w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-[inset_0_1px_0_0_var(--highlight)]">
          <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3">
            <h3 className="text-base font-semibold tracking-[-0.02em]">
              {project.title}
            </h3>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-tint px-3 font-mono text-xs text-fg transition-colors hover:border-line-strong hover:bg-surface-hover"
            >
              <X aria-hidden="true" className="size-3.5" />
              Close
            </button>
          </div>
          <div className="relative aspect-[16/10] max-h-[75dvh] w-full bg-canvas">
            {open && (
              <Image
                src={project.image}
                alt={`${project.title} dashboard`}
                fill
                unoptimized
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="object-contain object-center"
              />
            )}
          </div>
        </div>
      </dialog>
    </div>
  );
}
