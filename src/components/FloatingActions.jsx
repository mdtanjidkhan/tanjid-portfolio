"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaWhatsapp, FaArrowUp } from "react-icons/fa";
// For email later: import { FaWhatsapp, FaArrowUp, FaEnvelope } from "react-icons/fa";

const WHATSAPP_NUMBER = "8801831562894";
const WHATSAPP_MESSAGE =
  "Hi Tanjid, I saw your portfolio and would like to talk.";

// Contact buttons on the left side. To add a new button, add one object here.

const contactActions = [
  // {
  //   id: "whatsapp",
  //   label: "Chat on WhatsApp",
  //   href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  //     WHATSAPP_MESSAGE
  //   )}`,
  //   icon: FaWhatsapp,
  //   className: "bg-[#25D366] text-white hover:brightness-110",
  //   external: true,
  // },

  // EMAIL: remove the two slashes from each line below and import FaEnvelope above.
  // {
  //   id: "email",
  //   label: "Send an email",
  //   href: "https://mail.google.com/mail/?view=cm&fs=1&to=tanjidkhan.dev@gmail.com&su=Hello%20Tanjid",
  //   icon: FaEnvelope,
  //   className: "bg-primary text-primary-content hover:brightness-110",
  //   external: true,
  // },
];

const buttonBase =
  "flex h-12 w-12 items-center justify-center rounded-full shadow-lg transition-[filter,transform] duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-base-100";

export default function FloatingActions() {
  const reduceMotion = useReducedMotion();
  const [pastHero, setPastHero] = useState(false);
  const [atFooter, setAtFooter] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("home");
    const footer = document.querySelector("footer");

    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        // "past" means the hero is out of view and scrolled above the screen
        setPastHero(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0 }
    );

    const footerObserver = new IntersectionObserver(
      ([entry]) => setAtFooter(entry.isIntersecting),
      { threshold: 0 }
    );

    if (hero) heroObserver.observe(hero);
    if (footer) footerObserver.observe(footer);

    return () => {
      heroObserver.disconnect();
      footerObserver.disconnect();
    };
  }, []);

  const showContact = pastHero && !atFooter;
  const showTop = atFooter;

  const motionProps = {
    initial: reduceMotion ? false : { opacity: 0, y: 16, scale: 0.9 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.9 },
    transition: { duration: reduceMotion ? 0 : 0.25 },
  };

  const scrollToTop = () =>
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });

  return (
    <>
      {/* Left side: contact buttons (after the hero, hidden at the footer) */}
      <div className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-4 z-40 flex flex-col gap-3 sm:left-6">
        <AnimatePresence>
          {showContact &&
            contactActions.map((action) => {
              const Icon = action.icon;
              return (
                <motion.a
                  key={action.id}
                  {...motionProps}
                  href={action.href}
                  target={action.external ? "_blank" : undefined}
                  rel={action.external ? "noopener noreferrer" : undefined}
                  aria-label={action.label}
                  title={action.label}
                  className={`${buttonBase} ${action.className}`}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </motion.a>
              );
            })}
        </AnimatePresence>
      </div>

      {/* Right side: back to top (only at the footer) */}
      <div className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-40 sm:right-6">
        <AnimatePresence>
          {showTop && (
            <motion.button
              key="back-to-top"
              {...motionProps}
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className={`${buttonBase} bg-primary text-primary-content hover:brightness-110`}
            >
              <FaArrowUp className="h-5 w-5" aria-hidden="true" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}