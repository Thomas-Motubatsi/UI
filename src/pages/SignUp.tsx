import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const field = {
  hidden: { opacity: 0, x: -8 },
  show: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.07 * i, type: "spring", stiffness: 320, damping: 28 },
  }),
};

export default function SignUp() {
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
        <h1>Create your account</h1>
        <p className="auth-card__sub">Join in a few seconds — wire this form to your backend when ready.</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          <motion.div className="form-field" custom={0} variants={field} initial="hidden" animate="show">
            <label htmlFor="signup-name">Name</label>
            <input id="signup-name" name="name" type="text" autoComplete="name" placeholder="Thomas Arthur" required />
          </motion.div>
          <motion.div className="form-field" custom={1} variants={field} initial="hidden" animate="show">
            <label htmlFor="signup-email">Email</label>
            <input id="signup-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
          </motion.div>
          <motion.div className="form-field" custom={2} variants={field} initial="hidden" animate="show">
            <label htmlFor="signup-password">Password</label>
            <input
              id="signup-password"
              name="password"
              type="password"
              autoComplete="new-password"
              placeholder="At least 8 characters"
              minLength={8}
              required
            />
          </motion.div>
          <motion.div custom={3} variants={field} initial="hidden" animate="show">
            <motion.button
              type="submit"
              className="btn btn--primary"
              style={{ width: "100%" }}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              Sign up
            </motion.button>
          </motion.div>
        </form>
        <p className="form-footer">
          Already have an account? <Link to="/sign-in">Sign in</Link>
        </p>
      </motion.div>
    </motion.section>
  );
}
