"use client";

import { motion } from "framer-motion";
import { EASE_LUXURY, useReducedMotion } from "@/lib/motion";

interface SplitHeadlineProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  animateOnMount?: boolean;
  splitBy?: "char" | "word";
}

export default function SplitHeadline({
  text,
  className = "",
  as: Tag = "h1",
  animateOnMount = false,
  splitBy = "char",
}: SplitHeadlineProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <Tag className={className} style={{ whiteSpace: "pre-line" }}>
        {text}
      </Tag>
    );
  }

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: splitBy === "word" ? 0.06 : 0.02,
        delayChildren: animateOnMount ? 0.3 : 0,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 32, filter: "blur(6px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: EASE_LUXURY },
    },
  };

  const lines = text.split("\n");

  const renderLine = (line: string, lineIndex: number) => {
    if (splitBy === "word") {
      const words = line.trim().split(/\s+/).filter(Boolean);
      return (
        <span
          key={`line-${lineIndex}`}
          className={lineIndex > 0 ? "block mt-[0.08em]" : "block"}
        >
          {words.map((word, i) => (
            <motion.span
              key={`${word}-${i}`}
              variants={item}
              className="inline-block whitespace-nowrap"
            >
              {word}
              {i < words.length - 1 ? "\u00A0" : ""}
            </motion.span>
          ))}
        </span>
      );
    }

    // Character split — keep whole words on one line (no mid-word breaks)
    const segments = line.split(/(\s+)/).filter((s) => s.length > 0);
    return (
      <span
        key={`line-${lineIndex}`}
        className={lineIndex > 0 ? "block mt-[0.08em]" : "block"}
      >
        {segments.map((segment, si) => {
          if (/^\s+$/.test(segment)) {
            return (
              <span key={`space-${si}`} className="inline-block w-[0.3em]" />
            );
          }
          return (
            <span key={`word-${si}`} className="inline-block whitespace-nowrap">
              {segment.split("").map((char, ci) => (
                <motion.span
                  key={`${char}-${ci}`}
                  variants={item}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </span>
          );
        })}
      </span>
    );
  };

  return (
    <Tag className={`${className} text-balance`}>
      <motion.span
        className="inline-block"
        variants={container}
        initial="hidden"
        animate={animateOnMount ? "visible" : undefined}
        whileInView={animateOnMount ? undefined : "visible"}
        viewport={{ once: true, margin: "-60px" }}
      >
        {lines.map((line, i) => renderLine(line, i))}
      </motion.span>
    </Tag>
  );
}
