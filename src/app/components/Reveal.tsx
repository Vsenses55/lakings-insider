import { motion, type Variants } from "motion/react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "footer";
  delay?: number;
};

const variants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

// Fades + slides a section in the first time it scrolls into view.
// `once: true` means it never re-triggers on scroll back up, and
// `amount: 0.2` fires once ~20% of the section is visible so it
// doesn't wait for the whole (often tall) section to clear the fold.
export default function Reveal({ children, className, as = "div", delay = 0 }: RevealProps) {
  const Component = as === "footer" ? motion.footer : motion.div;
  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={variants}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
    >
      {children}
    </Component>
  );
}
