

// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { motion, useReducedMotion } from "framer-motion";
// import {
//   FaShieldAlt,
//   FaServer,
//   FaCreditCard,
//   FaArrowRight,
//   FaGraduationCap,
// } from "react-icons/fa";

// const highlights = [
//   {
//     icon: FaShieldAlt,
//     title: "Authentication & Access Control",
//     description:
//       "Secure login with Better Auth and JWT, plus role-based dashboards for admins, teachers, students, founders and collaborators.",
//   },
//   {
//     icon: FaServer,
//     title: "REST APIs & MongoDB",
//     description:
//       "Express.js backends with structured data models, protected routes and APIs connected to Next.js frontends.",
//   },
//   {
//     icon: FaCreditCard,
//     title: "Payments & AI Features",
//     description:
//       "Stripe Checkout for premium access and Gemini AI to generate structured project plans.",
//   },
// ];

// const facts = [
//   { value: "3", label: "Live full-stack projects" },
//   { value: "Solo", label: "Built end to end" },
//   { value: "10+", label: "Technologies used" },
//   { value: "TS · MySQL", label: "Currently learning" },
// ];

// export default function About() {
//   const reduceMotion = useReducedMotion();

//   const fadeUp = {
//     initial: reduceMotion ? false : { opacity: 0, y: 24 },
//     whileInView: { opacity: 1, y: 0 },
//     viewport: { once: true, amount: 0.25 },
//     transition: { duration: reduceMotion ? 0 : 0.55 },
//   };

//   return (
//     <section
//       id="about"
//       className="bg-base-200/40 pb-16 pt-16 sm:pb-20 sm:pt-20 lg:pt-24"
//     >
//       <div className="mx-auto max-w-6xl px-4">
//         {/* Section Heading */}
//         <motion.div {...fadeUp} className="mb-12 text-center">
//           <h2 className="text-3xl font-bold tracking-tight text-base-content sm:text-4xl">
//             About <span className="text-primary">Me</span>
//           </h2>
//           <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-primary" />
//         </motion.div>

//         {/* Photo + Introduction */}
//         <div className="mb-14 grid items-center gap-12 lg:grid-cols-[340px_1fr] lg:gap-16">
//           {/* Photo with animated glow and offset frame */}
//           <motion.div
//             {...fadeUp}
//             className="group relative mx-auto w-[min(72vw,300px)] lg:mx-0 lg:w-full"
//           >
//             {/* Soft glow behind the photo */}
//             <motion.div
//               aria-hidden="true"
//               className="absolute -inset-5 rounded-[2.5rem] bg-primary/30 blur-2xl"
//               animate={
//                 reduceMotion
//                   ? undefined
//                   : { opacity: [0.35, 0.65, 0.35], scale: [1, 1.04, 1] }
//               }
//               transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
//               style={reduceMotion ? { opacity: 0.4 } : undefined}
//             />

//             {/* Offset frame (slides into place once) */}
//             <div
//               aria-hidden="true"
//               className="absolute inset-0 transition-transform duration-300 md:group-hover:translate-x-1.5 md:group-hover:translate-y-1.5"
//             >
//               <motion.div
//                 className="h-full w-full rounded-3xl border-2 border-primary/60"
//                 initial={
//                   reduceMotion
//                     ? { opacity: 1, x: 12, y: 12 }
//                     : { opacity: 0, x: 0, y: 0 }
//                 }
//                 whileInView={{ opacity: 1, x: 12, y: 12 }}
//                 viewport={{ once: true, amount: 0.25 }}
//                 transition={{
//                   duration: reduceMotion ? 0 : 0.6,
//                   delay: reduceMotion ? 0 : 0.3,
//                   ease: "easeOut",
//                 }}
//               />
//             </div>

//             {/* Photo */}
//             <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-base-300 bg-base-200 shadow-xl transition-transform duration-300 md:group-hover:-translate-y-1">
//               <Image
//                 src="/tanjid-about.webp"
//                 alt="Md. Tanjid Khan working on his laptop"
//                 fill
//                 sizes="(min-width: 1024px) 340px, 72vw"
//                 className="object-cover"
//               />
//             </div>
//           </motion.div>

//           {/* Introduction */}
//           <motion.div {...fadeUp} className="text-center lg:text-left">
//             <h3 className="mb-5 text-xl font-semibold text-base-content sm:text-2xl">
//               I build complete web apps, from the database to the interface.
//             </h3>

//             <p
//               lang="en"
//               className="mx-auto max-w-xl hyphens-auto text-justify text-sm leading-7 text-base-content/75 sm:text-base sm:leading-8 lg:mx-0"
//             >
//               I'm a Full-Stack JavaScript developer who builds complete web
//               apps with React, Next.js, Node.js, Express and MongoDB. I
//               designed, built and deployed three live projects on my own,
//               covering authentication, role-based dashboards, REST APIs, Stripe
//               payments and AI integration. I'm open to full-stack roles and
//               freelance projects.
//             </p>

//             {/* Education */}
//             <div className="mx-auto mt-6 flex max-w-xl items-start gap-4 rounded-xl border border-base-300 bg-base-100 p-4 text-left lg:mx-0">
//               <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-lg text-primary">
//                 <FaGraduationCap aria-hidden="true" />
//               </div>
//               <div>
//                 <p className="font-semibold text-base-content">
//                   Diploma in Electrical Technology
//                 </p>
//                 <p className="text-sm leading-6 text-base-content/75">
//                   Classic Engineering Institute of Technology, Sirajganj ·
//                   Expected 2027
//                 </p>
//               </div>
//             </div>

//             {/* Links (the Resume button stays in the Hero section) */}
//             <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
//               <Link href="#projects" className="btn btn-primary rounded-xl">
//                 Explore My Projects
//                 <FaArrowRight aria-hidden="true" />
//               </Link>

//               <a
//                 href="https://github.com/mdtanjidkhan"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="btn btn-outline rounded-xl"
//               >
//                 View GitHub
//               </a>

//               <Link href="#contact" className="btn btn-ghost rounded-xl">
//                 Contact Me
//               </Link>
//             </div>
//           </motion.div>
//         </div>

//         {/* Key Highlights */}
//         <motion.div
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.15 }}
//           variants={{
//             hidden: {},
//             visible: {
//               transition: { staggerChildren: reduceMotion ? 0 : 0.12 },
//             },
//           }}
//           className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
//         >
//           {highlights.map((item) => {
//             const Icon = item.icon;
//             return (
//               <motion.article
//                 key={item.title}
//                 variants={{
//                   hidden: { opacity: 0, y: 18 },
//                   visible: {
//                     opacity: 1,
//                     y: 0,
//                     transition: { duration: reduceMotion ? 0 : 0.45 },
//                   },
//                 }}
//                 className="rounded-2xl border border-base-300 bg-base-100 p-6 transition-colors duration-300 hover:border-primary/50"
//               >
//                 <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-xl text-primary">
//                   <Icon aria-hidden="true" />
//                 </div>
//                 <h3 className="mb-3 text-lg font-semibold text-base-content">
//                   {item.title}
//                 </h3>
//                 <p className="text-sm leading-7 text-base-content/75">
//                   {item.description}
//                 </p>
//               </motion.article>
//             );
//           })}
//         </motion.div>

//         {/* Quick Facts */}
//         <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
//           {facts.map((fact) => (
//             <div
//               key={fact.label}
//               className="rounded-xl border border-base-300 bg-base-100 px-4 py-5 text-center"
//             >
//               <p className="mb-2 text-2xl font-bold text-primary sm:text-3xl">
//                 {fact.value}
//               </p>
//               <p className="text-sm leading-6 text-base-content/75">
//                 {fact.label}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }





"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  FaShieldAlt,
  FaServer,
  FaCreditCard,
  FaArrowRight,
  FaGraduationCap,
} from "react-icons/fa";
import TouchRipple from "@/components/TouchRipple";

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
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef(null);

  const fadeUp = {
    initial: reduceMotion ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: { duration: reduceMotion ? 0 : 0.55 },
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden bg-base-200/40 pb-16 pt-16 sm:pb-20 sm:pt-20 lg:pt-24"
    >
      {/* Decorative layer: tap/click ripples and a soft glow behind the content */}
      <TouchRipple targetRef={sectionRef} />

      <div className="relative z-10 mx-auto max-w-6xl px-4">
        {/* Section Heading */}
        <motion.div {...fadeUp} className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-base-content sm:text-4xl">
            About <span className="text-primary">Me</span>
          </h2>
          <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-primary" />
        </motion.div>

        {/* Photo + Introduction */}
        <div className="mb-14 grid items-center gap-12 lg:grid-cols-[340px_1fr] lg:gap-16">
          {/* Photo with animated glow and offset frame */}
          <motion.div
            {...fadeUp}
            className="group relative mx-auto w-[min(72vw,300px)] lg:mx-0 lg:w-full"
          >
            {/* Soft glow behind the photo */}
            <motion.div
              aria-hidden="true"
              className="absolute -inset-5 rounded-[2.5rem] bg-primary/30 blur-2xl"
              animate={
                reduceMotion
                  ? undefined
                  : { opacity: [0.35, 0.65, 0.35], scale: [1, 1.04, 1] }
              }
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              style={reduceMotion ? { opacity: 0.4 } : undefined}
            />

            {/* Offset frame (slides into place once) */}
            <div
              aria-hidden="true"
              className="absolute inset-0 transition-transform duration-300 md:group-hover:translate-x-1.5 md:group-hover:translate-y-1.5"
            >
              <motion.div
                className="h-full w-full rounded-3xl border-2 border-primary/60"
                initial={
                  reduceMotion
                    ? { opacity: 1, x: 12, y: 12 }
                    : { opacity: 0, x: 0, y: 0 }
                }
                whileInView={{ opacity: 1, x: 12, y: 12 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.6,
                  delay: reduceMotion ? 0 : 0.3,
                  ease: "easeOut",
                }}
              />
            </div>

            {/* Photo */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-base-300 bg-base-200 shadow-xl transition-transform duration-300 md:group-hover:-translate-y-1">
              <Image
                src="/tanjid-about.webp"
                alt="Md. Tanjid Khan working on his laptop"
                fill
                sizes="(min-width: 1024px) 340px, 72vw"
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Introduction */}
          <motion.div {...fadeUp} className="text-center lg:text-left">
            <h3 className="mb-5 text-xl font-semibold text-base-content sm:text-2xl">
              I build complete web apps, from the database to the interface.
            </h3>

            <p
              lang="en"
              className="mx-auto max-w-xl hyphens-auto text-justify text-sm leading-7 text-base-content/75 sm:text-base sm:leading-8 lg:mx-0"
            >
              I'm a Full-Stack JavaScript developer who builds complete web
              apps with React, Next.js, Node.js, Express and MongoDB. I
              designed, built and deployed three live projects on my own,
              covering authentication, role-based dashboards, REST APIs, Stripe
              payments and AI integration. I'm open to full-stack roles and
              freelance projects.
            </p>

            {/* Education */}
            <div className="mx-auto mt-6 flex max-w-xl items-start gap-4 rounded-xl border border-base-300 bg-base-100 p-4 text-left lg:mx-0">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-lg text-primary">
                <FaGraduationCap aria-hidden="true" />
              </div>
              <div>
                <p className="font-semibold text-base-content">
                  Diploma in Electrical Technology
                </p>
                <p className="text-sm leading-6 text-base-content/75">
                  Classic Engineering Institute of Technology, Sirajganj ·
                  Expected 2027
                </p>
              </div>
            </div>

            {/* Links (the Resume button stays in the Hero section) */}
            <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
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
          </motion.div>
        </div>

        {/* Key Highlights */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: reduceMotion ? 0 : 0.12 },
            },
          }}
          className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: reduceMotion ? 0 : 0.45 },
                  },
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
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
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
      </div>
    </section>
  );
}