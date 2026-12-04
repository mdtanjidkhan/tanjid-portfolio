

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaShieldAlt,
  FaServer,
  FaCreditCard,
  FaArrowRight,
  FaGraduationCap,
} from "react-icons/fa";

const highlights = [
  {
    icon: FaShieldAlt,
    title: "Authentication & Access Control",
    description:
      "Secure login with Better Auth and JWT, plus role-based dashboards for admins, teachers, students, founders and collaborators.",
  },
  {
    icon: FaServer,
    title: "REST APIs & MongoDB",
    description:
      "Express.js backends with structured data models, protected routes and APIs connected to Next.js frontends.",
  },
  {
    icon: FaCreditCard,
    title: "Payments & AI Features",
    description:
      "Stripe Checkout for premium access and Gemini AI to generate structured project plans.",
  },
];

const facts = [
  { value: "3", label: "Live full-stack projects" },
  { value: "Solo", label: "Built end to end" },
  { value: "10+", label: "Technologies used" },
  { value: "TS · MySQL", label: "Currently learning" },
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-base-200/40 pb-16 pt-16 sm:pb-20 sm:pt-20 lg:pt-24"
    >
      <div className="mx-auto max-w-6xl px-4">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-base-content sm:text-4xl">
            About <span className="text-primary">Me</span>
          </h2>
          <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-primary" />
        </motion.div>

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <h3 className="mb-5 text-xl font-semibold text-base-content sm:text-2xl">
            I build complete web apps, from the database to the interface.
          </h3>

          <p className="mx-auto max-w-2xl px-2 text-sm leading-7 text-base-content/75 sm:px-0 sm:text-base sm:leading-8">
            I'm a Full-Stack JavaScript developer working with{" "}
            <span className="font-medium text-primary">
              React, Next.js, Node.js, Express and MongoDB
            </span>
            . I designed, built and deployed three live projects on my own,
            covering the UI, REST APIs, authentication, payments and hosting.
            I'm open to remote and freelance full-stack roles.
          </p>
        </motion.div>

        {/* Key Highlights */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
          className="mb-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
                }}
                className="rounded-2xl border border-base-300 bg-base-100 p-6 transition-colors duration-300 hover:border-primary/50"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-xl text-primary">
                  <Icon aria-hidden="true" />
                </div>
                <h3 className="mb-3 text-lg font-semibold text-base-content">
                  {item.title}
                </h3>
                <p className="text-sm leading-7 text-base-content/75">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Quick Facts */}
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="rounded-xl border border-base-300 bg-base-100 px-4 py-5 text-center"
            >
              <p className="mb-2 text-2xl font-bold text-primary sm:text-3xl">
                {fact.value}
              </p>
              <p className="text-sm leading-6 text-base-content/75">
                {fact.label}
              </p>
            </div>
          ))}
        </div>

        {/* Education */}
        <div className="mx-auto flex max-w-3xl items-start gap-4 rounded-xl border border-base-300 bg-base-100 p-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-lg text-primary">
            <FaGraduationCap aria-hidden="true" />
          </div>
          <div>
            <p className="font-semibold text-base-content">
              Diploma in Electrical Technology
            </p>
            <p className="text-sm leading-6 text-base-content/75">
              Classic Engineering Institute of Technology, Sirajganj · Expected
              2027
            </p>
          </div>
        </div>

        {/* Links (Resume button stays in the Hero section) */}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="#projects" className="btn btn-primary rounded-xl">
            Explore My Projects
            <FaArrowRight aria-hidden="true" />
          </Link>

          <a
            href="https://github.com/mdtanjidkhan"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline rounded-xl"
          >
            View GitHub
          </a>

          <Link href="#contact" className="btn btn-ghost rounded-xl">
            Contact Me
          </Link>
        </div>
      </div>
    </section>
  );
}