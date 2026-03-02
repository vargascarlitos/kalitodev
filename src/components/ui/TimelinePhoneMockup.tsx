"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { MockupScreen } from "@/lib/types";

interface TimelinePhoneMockupProps {
  mockupScreens: MockupScreen[];
  isLeft: boolean;
  index: number;
}

function PhoneFrame({
  mockupScreen,
  accentColor,
}: {
  mockupScreen: MockupScreen;
  accentColor: string;
}) {
  return (
    <div
      className="relative w-[180px] h-[360px] rounded-[2.5rem] border-2 border-border bg-card overflow-hidden"
      style={{
        boxShadow: `0 0 40px ${accentColor}20, 0 0 80px ${accentColor}10, 0 20px 60px rgba(0,0,0,0.4)`,
      }}
    >
      {/* Dynamic Island */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-black rounded-full z-10" />

      {mockupScreen.screenImage ? (
        /* Real screenshot */
        <Image
          src={mockupScreen.screenImage}
          alt={mockupScreen.appName}
          fill
          className="object-cover object-top"
          sizes="180px"
        />
      ) : (
        /* CSS mockup fallback */
        <>
          <div
            className={`absolute inset-0 bg-gradient-to-br ${mockupScreen.gradient} opacity-10`}
          />
          <div className="relative h-full flex flex-col pt-10 px-4 pb-4">
            {/* Status bar */}
            <div className="flex items-center justify-between mb-4">
              <div className="text-[8px] text-text-secondary font-medium">9:41</div>
              <div className="flex gap-0.5">
                <div className="w-2.5 h-1.5 rounded-sm bg-text-secondary/40" />
                <div className="w-1.5 h-1.5 rounded-sm bg-text-secondary/40" />
                <div className="w-1 h-1.5 rounded-full bg-text-secondary/40" />
              </div>
            </div>

            {/* App header */}
            <div className="mb-3">
              <div
                className="text-[10px] font-bold font-heading"
                style={{ color: accentColor }}
              >
                {mockupScreen.appName}
              </div>
              <div className="w-12 h-0.5 mt-1 rounded-full bg-text-muted/30" />
            </div>

            {/* Balance card */}
            <div
              className="rounded-xl p-3 mb-3"
              style={{
                background: `linear-gradient(135deg, ${accentColor}20, ${accentColor}08)`,
                border: `1px solid ${accentColor}15`,
              }}
            >
              <div className="text-[7px] text-text-muted mb-1">Balance</div>
              <div
                className="text-sm font-bold font-heading"
                style={{ color: accentColor }}
              >
                Gs. ****
              </div>
            </div>

            {/* Action buttons row */}
            <div className="flex gap-2 mb-3">
              {["Enviar", "Pagar", "QR"].map((label) => (
                <div
                  key={label}
                  className="flex-1 rounded-lg py-1.5 text-center text-[7px] font-medium text-text-primary"
                  style={{
                    background: `${accentColor}15`,
                    border: `1px solid ${accentColor}10`,
                  }}
                >
                  {label}
                </div>
              ))}
            </div>

            {/* Transaction list */}
            <div className="flex-1 space-y-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 rounded-lg bg-background/40 p-2"
                >
                  <div
                    className="w-5 h-5 rounded-full shrink-0"
                    style={{
                      background: `${accentColor}${20 + i * 10}`,
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="w-full h-1.5 rounded-full bg-text-muted/20" />
                    <div className="w-2/3 h-1 rounded-full bg-text-muted/10 mt-1" />
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom nav */}
            <div className="flex justify-around pt-2 mt-auto border-t border-border/30">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-4 h-4 rounded-md"
                  style={{
                    background:
                      i === 1 ? `${accentColor}40` : "rgba(100,116,139,0.15)",
                  }}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default function TimelinePhoneMockup({
  mockupScreens,
  isLeft,
  index,
}: TimelinePhoneMockupProps) {
  const isMultiple = mockupScreens.length > 1;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
      className="hidden lg:flex items-center justify-center"
    >
      <div className="flex items-end" style={{ gap: isMultiple ? "5px" : "0px" }}>
        {mockupScreens.map((screen, phoneIndex) => (
          <div
            key={screen.appName}
            className="phone-3d"
            style={{
              zIndex: mockupScreens.length - phoneIndex,
              marginTop: isMultiple && phoneIndex > 0 ? "40px" : "0px",
            }}
          >
            <div
              style={{
                transform: isLeft
                  ? `rotateY(-12deg) rotateX(6deg)`
                  : `rotateY(12deg) rotateX(6deg)`,
                transformStyle: "preserve-3d",
              }}
            >
              <div
                className="phone-float"
                style={{ animationDelay: `${index * 0.5 + phoneIndex * 0.8}s` }}
              >
                <PhoneFrame
                  mockupScreen={screen}
                  accentColor={screen.accentColor}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
