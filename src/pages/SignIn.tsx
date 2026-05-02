import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const field = {
  hidden: { opacity: 0, x: -8 },
  show: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.08 * i, type: "spring", stiffness: 320, damping: 28 },
  }),
};

export default function SignIn() {
  return (
    <motion.section
      className="page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="auth-card"
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
      >
        <h1>Welcome back</h1>
        <p className="auth-card__sub">Sign in to continue.</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          <motion.div className="form-field" custom={0} variants={field} initial="hidden" animate="show">
            <label htmlFor="signin-email">Email</label>
            <input id="signin-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
          </motion.div>
          <motion.div className="form-field" custom={1} variants={field} initial="hidden" animate="show">
            <label htmlFor="signin-password">Password</label>
            <input
              id="signin-password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              required
            />
          </motion.div>
          <motion.div custom={2} variants={field} initial="hidden" animate="show">
            <motion.button
              type="submit"
              className="btn btn--primary"
              style={{ width: "100%" }}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              Sign in
            </motion.button>
          </motion.div>
        </form>
        <p className="form-footer">
          No account? <Link to="/sign-up">Sign up</Link>
        </p>
      </motion.div>
    </motion.section>
  );
}
