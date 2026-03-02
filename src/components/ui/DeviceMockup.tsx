"use client";

import { motion } from "framer-motion";

export default function DeviceMockup() {
  return (
    <div className="perspective-container">
      <motion.div
        className="mockup-device relative mx-auto w-[240px] sm:w-[280px] lg:w-[300px]"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        {/* Phone frame */}
        <div className="relative overflow-hidden rounded-[2.5rem] border-2 border-border bg-card p-3 shadow-2xl shadow-primary/10">
          {/* Notch */}
          <div className="absolute left-1/2 top-0 z-10 h-6 w-28 -translate-x-1/2 rounded-b-2xl bg-background" />

          {/* Screen */}
          <div className="relative aspect-[9/19] overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary/20 via-background to-cyan-900/20">
            {/* Status bar */}
            <div className="flex items-center justify-between px-6 pt-8 text-[10px] text-text-secondary">
              <span>9:41</span>
              <div className="flex gap-1">
                <div className="h-2 w-2 rounded-full bg-text-secondary" />
                <div className="h-2 w-2 rounded-full bg-text-secondary" />
                <div className="h-2 w-3 rounded-full bg-text-secondary" />
              </div>
            </div>

            {/* Mock app content */}
            <div className="space-y-3 p-5 pt-4">
              <div className="h-3 w-24 rounded-full bg-primary/40" />
              <div className="h-5 w-36 rounded-full bg-text-primary/20" />
              <div className="mt-4 space-y-2">
                <div className="h-20 rounded-xl bg-surface/60" />
                <div className="flex gap-2">
                  <div className="h-16 flex-1 rounded-xl bg-primary/20" />
                  <div className="h-16 flex-1 rounded-xl bg-cyan-500/20" />
                </div>
              </div>
              <div className="mt-3 space-y-2">
                <div className="h-3 w-full rounded-full bg-text-primary/10" />
                <div className="h-3 w-3/4 rounded-full bg-text-primary/10" />
                <div className="h-3 w-1/2 rounded-full bg-text-primary/10" />
              </div>
              <div className="mt-4 h-10 rounded-xl bg-primary/30" />
            </div>

            {/* Bottom nav mock */}
            <div className="absolute bottom-0 left-0 right-0 flex items-center justify-around border-t border-border/30 bg-surface/40 px-4 py-3">
              <div className="h-4 w-4 rounded bg-primary/60" />
              <div className="h-4 w-4 rounded bg-text-muted/30" />
              <div className="h-4 w-4 rounded bg-text-muted/30" />
              <div className="h-4 w-4 rounded bg-text-muted/30" />
            </div>
          </div>
        </div>

        {/* Glow effect behind device */}
        <div className="absolute -inset-10 -z-10 rounded-full bg-primary/10 blur-3xl" />
      </motion.div>
    </div>
  );
}
