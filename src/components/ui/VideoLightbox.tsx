"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Icon } from "./Icon";

type VideoLightboxProps = {
  videoUrl?: string;
  label: string;
  soonLabel: string;
  className?: string;
};

/**
 * "Watch demo" trigger that opens an embedded player in a modal.
 * Supports YouTube/Vimeo embed URLs or direct MP4 paths.
 */
export function VideoLightbox({ videoUrl, label, soonLabel, className = "" }: VideoLightboxProps) {
  const [open, setOpen] = useState(false);
  const isFile = videoUrl ? /\.(mp4|webm|ogg)$/i.test(videoUrl) : false;

  if (!videoUrl) {
    return (
      <span
        className={`inline-flex items-center gap-2 rounded-xl border border-dashed border-border px-4 py-2 text-sm text-fg-muted ${className}`}
      >
        <Icon name="Play" className="h-4 w-4" />
        {soonLabel}
      </span>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition hover:-translate-y-0.5 ${className}`}
      >
        <Icon name="Play" className="h-4 w-4" />
        {label}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              className="relative aspect-video w-full max-w-4xl overflow-hidden rounded-2xl bg-black shadow-2xl"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="absolute right-3 top-3 z-10 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
              >
                <Icon name="X" className="h-5 w-5" />
              </button>
              {isFile ? (
                <video src={videoUrl} controls autoPlay className="h-full w-full" />
              ) : (
                <iframe
                  src={videoUrl}
                  title={label}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
