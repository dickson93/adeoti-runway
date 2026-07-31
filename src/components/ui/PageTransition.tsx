"use client";

import { motion } from "framer-motion";
import { useReducedMotion, EASE_LUXURY } from "@/lib/motion";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();

  if (reduced) return <>{children}</>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE_LUXURY }}
    >
      {children}
    </motion.div>
  );
}
