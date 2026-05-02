import { motion } from "framer-motion";

const items = [
  {
    label: "Phone",
    value: "+27 64336718",
    href: "tel:+2764336718",
  },
  {
    label: "Email",
    value: "thomasarthur@gmail.com",
    href: "mailto:thomasarthur@gmail.com",
  },
  {
    label: "Location",
    value: "Johannesburg",
    href: null as string | null,
  },
];

const card = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 * i, type: "spring", stiffness: 280, damping: 26 },
  }),
};

export default function Contact() {
  return (
    <motion.section
      className="page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="page-hero">
        <p className="page-hero__eyebrow">Contact</p>
        <h1 className="page-hero__title">Let&apos;s talk</h1>
        <p className="page-hero__lead">
          Reach out by phone or email, or note our base in Johannesburg.
        </p>
      </div>

      <div className="contact-grid">
        {items.map((row, i) => (
          <motion.article
            key={row.label}
            className="contact-card"
            custom={i}
            variants={card}
            initial="hidden"
            animate="show"
            whileHover={{ scale: 1.02, borderColor: "rgba(94, 234, 212, 0.25)" }}
            transition={{ type: "spring", stiffness: 400, damping: 22 }}
          >
            <p className="contact-card__label">{row.label}</p>
            {row.href ? (
              <p className="contact-card__value">
                <a href={row.href}>{row.value}</a>
              </p>
            ) : (
              <p className="contact-card__value">{row.value}</p>
            )}
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}
