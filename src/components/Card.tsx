import React, { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { motion, useInView } from "framer-motion";

type CardProps = {
  title: string;
  selftext_html: string;
  url: string;
  score: number;
  index?: number; // Optional index for staggered animations
};

export default function Card({
  title,
  selftext_html,
  url,
  score,
  index = 0,
}: CardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-100px",
  });

  const decoded = new DOMParser().parseFromString(selftext_html, "text/html")
    .documentElement.textContent;

  // Animation variants
  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 10,
      scale: 0.9,
      rotateX: 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      transition: {
        duration: 0.6,
        delay: 0.1,
        ease: [0.25, 0.25, 0, 1] as const,
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const contentVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        delay: 0.1 + 0.2,
        duration: 0.5,
        type: "tween" as const,
      },
    },
  };

  const footerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.1 + 0.4,
        duration: 0.5,
        type: "tween" as const,
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      className="card"
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={cardVariants}
      whileHover={{
        y: -8,
        scale: 1.02,
        transition: { duration: 0.2, type: "tween" as const },
      }}
      whileTap={{ scale: 0.98 }}
    >
      <motion.h1 className="title" variants={contentVariants}>
        {title}
      </motion.h1>

      {selftext_html == null || decoded == "" ? (
        <motion.p className="no-content" variants={contentVariants}>
          No Content
        </motion.p>
      ) : (
        <motion.div
          className="content"
          variants={contentVariants}
          dangerouslySetInnerHTML={{ __html: decoded }}
        />
      )}

      <motion.div className="footer" variants={footerVariants}>
        <motion.span className="score" whileHover={{ scale: 1.1 }}>
          Score: {score}
        </motion.span>
        <motion.a
          href={url}
          className="link-btn"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{
            scale: 1.05,
            boxShadow: "0 8px 25px rgba(78, 205, 196, 0.4)",
          }}
          whileTap={{ scale: 0.95 }}
        >
          Visit
          <motion.div
            whileHover={{ x: 3 }}
            transition={{
              type: "spring" as const,
              stiffness: 400,
              damping: 10,
            }}
          >
            <ArrowRight className="arrow" />
          </motion.div>
        </motion.a>
      </motion.div>
    </motion.div>
  );
}
