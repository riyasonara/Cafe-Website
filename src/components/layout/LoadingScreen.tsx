"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import { Logo } from "@/components/ui/Logo";

export function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.8, ease: [0.77, 0, 0.175, 1] },
          }}
          className="fixed inset-0 bg-[var(--panel-dark)] z-[10000] flex flex-col items-center justify-center"
        >
          <div className="flex flex-col items-center gap-6 select-none">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative flex items-center justify-center w-24 h-24 rounded-full border-2 border-[var(--color-caramel)]/30"
            >
              <motion.div
                className="absolute inset-0 rounded-full border-t-2 border-[var(--color-caramel)]"
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              />
              <Image
                src="/images/brand/logo-mark.svg"
                alt="Velvet Roast"
                width={44}
                height={44}
                priority
                className="h-11 w-11"
              />
            </motion.div>

            <div className="overflow-hidden flex flex-col items-center">
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.215, 0.61, 0.355, 1] }}
              >
                <Logo variant="full" theme="dark" href="" className="max-h-9" />
              </motion.div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="text-[var(--color-caramel)] text-xs tracking-widest uppercase mt-3 font-medium"
              >
                Crafted Moments, Perfectly Brewed
              </motion.p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default LoadingScreen;
