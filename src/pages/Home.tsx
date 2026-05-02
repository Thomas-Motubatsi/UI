import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 28 } },
};

const features = [
  {
    title: "Motion-first",
    body: "Keep animation at minimun.",
  },
  {
    title: "Dark by default",
    body: "I love dark colours.",
  },
  {
    title: "Ready to extend",
    body: "Animation that can extend with your imagination.",
  },
];

export default function Home() {
  return (
    <motion.section
      className="page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div className="page-hero">
        <motion.p
          className="page-hero__eyebrow"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          Animated experience
        </motion.p>
        <motion.h1
          className="page-hero__title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 280, damping: 26, delay: 0.05 }}
        >
          Build momentum the moment visitors land.
        </motion.h1>
        <motion.p
          className="page-hero__lead"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          A compact React starter with a dark theme, smooth transitions, and clear paths to sign in,
          sign up, or get in touch.
        </motion.p>
        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28 }}
        >
          <Link to="/sign-up" className="btn btn--primary">
            Create account
          </Link>
          <Link to="/contact" className="btn btn--ghost">
            Contact us
          </Link>
        </motion.div>
      </div>

      <motion.div
        className="feature-grid"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {features.map((f) => (
          <motion.article key={f.title} className="feature-card" variants={item} whileHover={{ y: -4 }}>
            <h3>{f.title}</h3>
            <p>{f.body}</p>
          </motion.article>
        ))}
      </motion.div>
    </motion.section>
  );
}
