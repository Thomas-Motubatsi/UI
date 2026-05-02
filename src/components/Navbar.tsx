import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

const links = [
  { to: "/", label: "Home" },
  { to: "/sign-in", label: "Sign in" },
  { to: "/sign-up", label: "Sign up" },
  { to: "/contact", label: "Contact" },
] as const;

export default function Navbar() {
  return (
    <motion.header
      className="nav-wrap"
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 380, damping: 28 }}
    >
      <nav className="nav" aria-label="Primary">
        <NavLink to="/" className="nav-brand">
          <span className="nav-brand__mark" />
          Nova
        </NavLink>
        <ul className="nav-links">
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `nav-link${isActive ? " nav-link--active" : ""}`
                }
              >
                {({ isActive }) => (
                  <>
                    {label}
                    {isActive ? (
                      <motion.span
                        className="nav-link__underline"
                        layoutId="nav-underline"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                      />
                    ) : null}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  );
}
