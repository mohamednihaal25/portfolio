"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowUp } from "react-icons/fi";
import { cn } from "@/lib/utils";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.7, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 16 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToTop}
          aria-label="Back to top"
          className={cn(
            "fixed bottom-6 right-6 z-50",
            "flex h-11 w-11 items-center justify-center rounded-full",
            "border border-white/20 bg-white/80 backdrop-blur-md",
            "shadow-lg shadow-black/10 dark:shadow-black/30",
            "text-neutral-700 transition-colors",
            "hover:bg-brand-500 hover:text-white hover:border-brand-500",
            "dark:border-neutral-700/60 dark:bg-neutral-900/80",
            "dark:text-neutral-300 dark:hover:bg-brand-500 dark:hover:border-brand-500 dark:hover:text-white"
          )}
        >
          <FiArrowUp size={18} aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
