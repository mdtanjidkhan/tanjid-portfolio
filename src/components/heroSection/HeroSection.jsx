// "use client"
// import Link from 'next/link';
// import React from 'react';
// import { FaEnvelope, FaReact, FaTwitter } from 'react-icons/fa';
// import { RxLinkedinLogo } from 'react-icons/rx';
// import { SiGithub } from 'react-icons/si';
// import { Typewriter } from 'react-simple-typewriter';
// import { RiReactjsLine } from "react-icons/ri";
// import { TbBrandNextjs } from "react-icons/tb";
// import Image from "next/image";

// const HeroSection = () => {
//   return (
//     <div className="w-11/12 mx-auto px-4 md:px-8 mt-8">
//       <div className=" flex flex-col md:flex-row items-center justify-between gap-12">

//         <div className="ml-">
//           <h1 className="text-2xl sm:text-xl md:text-2xl font-extrabold tracking-tight leading-tight">
//             Hello 👋
//           </h1>
//           <h2 className="text-2xl sm:text-xl md:text-2xl font-extrabold tracking-tight leading-tight mt-2"> I'm <span className="text-primary bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Tanjid Khan</span>,</h2>
//           <p className="text-2xl font-bold md:text-3xl md:font-semibold text-secondary mt-4 min-h-[40px]">
//             {" "}
//             <span className="border-r-2 border-primary pr-1 font-bold text-primary">
//               <Typewriter
//                 words={["Full-Stack Web Developer_", "MERN Stack Developer_"]}
//                 loop={0}
//                 cursor
//                 cursorStyle="|"
//                 typeSpeed={80}
//                 deleteSpeed={80}
//                 delaySpeed={1500}
//               />
//             </span>
//           </p>
//           <p className="mt-3 text-base sm:text-lg md:text-xl text-base-content/80 max-w-xl mx-auto lg:mx-0 leading-relaxed">
//             I build responsive, secure, and production-ready full-stack applications,
//             bridging the gap between clean code and great user experience.
//           </p>
//           <div className="flex justify-center lg:justify-start items-center gap-6 mt-8 opacity-80">
//             <span className="w-18 h-[1px] bg-base-content/30"></span>

//             {/* GitHub */}
//             <a href="https://github.com/mdtanjidkhan" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors text-2xl">
//               <SiGithub />
//             </a>
//             {/* LinkedIn */}
//             <a href="https://www.linkedin.com/in/md-tanjid-khan" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors text-2xl">
//               <RxLinkedinLogo />
//             </a>
//             {/*  */}
//               <a
//         href="https://mail.google.com/mail/?view=cm&fs=1&to=tanjidkhan.dev@gmail.com"
//      target="_blank"
//      rel="noopener noreferrer"
//      className="hover:text-primary transition-colors text-2xl"
// >
//   <FaEnvelope />
// </a>

//             <span className="w-18 h-[1px] bg-base-content/30"></span>
//           </div>

//           <div className="flex justify-center lg:justify-start items-center gap-4 mt-10">
//              <a href="/Tanjid_MERN_Developer_Resume.pdf"  target="_blank"
//                rel="noopener noreferrer" >
//                <button className="btn btn-primary shadow-lg shadow-primary/20 px-8 rounded-xl gap-2">
//               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
//               Resume
//             </button>
//              </a>
//             <Link href='#projects'><button className="btn btn-outline btn-secondary px-8 rounded-xl gap-2">
//               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
//               View Projects
//             </button></Link>
//           </div>
//         </div>


//         <div className="flex justify-center order-1 lg:order-2 mt-8 md:mt-0">
//   <div
//     className="group relative w-80 h-80 sm:w-80 sm:h-80 md:w-[26rem] md:h-[26rem] lg:w-[28rem] lg:h-[28rem] xl:w-[31rem] xl:h-[31rem] rounded-full p-[6px] bg-gradient-to-tr from-primary via-secondary to-primary shadow-[0_20px_60px_rgba(59,130,246,0.35)] animate-[float_6s_ease-in-out_infinite]"
//   >
//     {/* Image */}
//     <div className="relative w-full h-full rounded-full overflow-hidden bg-base-100 p-2">

//       <Image
//         src="https://i.ibb.co.com/sxHqJYf/Whats-App-Image-2026-05-26-at-8-53-31-AM.jpg"
//         alt="Tanjid Khan"
//         fill
//         priority
//        sizes="(max-width: 768px) 18rem, (max-width: 1024px) 26rem, 33rem"
//         className="rounded-full object-cover transition-all duration-700 ease-out group-hover:scale-105 group-hover:rotate-1"
//       />

//       {/* Shine Effect */}
//       <div className="absolute inset-0 overflow-hidden rounded-full">
//         <div className="absolute -left-full top-0 h-full w-1/2 skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:left-[160%] transition-all duration-1000"></div>
//       </div>

//     </div>

//     {/* React Icon */}
//     <div className="absolute -top-3 -left-3 bg-slate-800 p-3 rounded-full border border-cyan-400 shadow-lg shadow-cyan-500/40 animate-[float_4s_ease-in-out_infinite]">
//       <RiReactjsLine className="text-cyan-400 text-3xl" />
//     </div>

//     {/* Next.js Icon */}
//     <div className="absolute -bottom-3 -right-3 bg-slate-800 p-3 rounded-full border border-white shadow-lg shadow-white/30 animate-[float_5s_ease-in-out_infinite]">
//       <TbBrandNextjs className="text-white text-3xl" />
//     </div>

//     {/* Glow */}
//     <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary via-secondary to-primary blur-3xl opacity-40 group-hover:opacity-70 transition-all duration-700 -z-10"></div>
//   </div>
// </div>

//       </div>
//     </div>

//   );
// };

// export default HeroSection;





"use client";

import Link from "next/link";
import Image from "next/image";
import { FaEnvelope } from "react-icons/fa";
import { RxLinkedinLogo } from "react-icons/rx";
import { SiGithub } from "react-icons/si";
import { Typewriter } from "react-simple-typewriter";
import TechOrbit from "./TechOrbit";

const HERO_PHOTO =
  "https://i.ibb.co.com/sxHqJYf/Whats-App-Image-2026-05-26-at-8-53-31-AM.jpg";

const EMAIL_LINK =
  "https://mail.google.com/mail/?view=cm&fs=1&to=tanjidkhan.dev@gmail.com&su=Portfolio%20inquiry";

const HeroSection = () => {
  return (
    <div className="mx-auto mt-8 w-11/12 px-4 md:px-8">
      <div className="flex flex-col items-center justify-between gap-10 lg:flex-row lg:gap-12">
        {/* Text */}
        <div className="text-center lg:text-left">
          <h1 className="text-2xl font-extrabold leading-tight tracking-tight md:text-3xl">
            <span className="block">Hello 👋</span>
            <span className="mt-2 block">
              I&apos;m{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Tanjid Khan
              </span>
              ,
            </span>
          </h1>

          <p className="mt-4 min-h-[40px] text-2xl font-bold text-primary md:text-3xl md:font-semibold">
            <span className="sr-only">Full-Stack Web Developer</span>
            <span aria-hidden="true">
              <Typewriter
                words={["Full-Stack Web Developer", "MERN Stack Developer"]}
                loop={0}
                cursor
                cursorStyle="|"
                typeSpeed={80}
                deleteSpeed={80}
                delaySpeed={1500}
              />
            </span>
          </p>

          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-base-content/80 sm:text-lg md:text-xl lg:mx-0">
            I build responsive, secure, and production-ready full-stack
            applications, bridging the gap between clean code and great user
            experience.
          </p>

          {/* Social links */}
          <div className="mt-8 flex items-center justify-center gap-6 opacity-80 lg:justify-start">
            <span className="h-[1px] w-18 bg-base-content/30"></span>

            <a
              href="https://github.com/mdtanjidkhan"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-2xl transition-colors hover:text-primary"
            >
              <SiGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/md-tanjid-khan"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-2xl transition-colors hover:text-primary"
            >
              <RxLinkedinLogo />
            </a>
            <a
              href={EMAIL_LINK}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Email me"
              className="text-2xl transition-colors hover:text-primary"
            >
              <FaEnvelope />
            </a>

            <span className="h-[1px] w-18 bg-base-content/30"></span>
          </div>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href="/Tanjid_MERN_Developer_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary gap-2 rounded-xl px-8 shadow-lg shadow-primary/20"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Resume
            </a>

            <Link
              href="#projects"
              className="btn btn-outline btn-secondary gap-2 rounded-xl px-8"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              View Projects
            </Link>
          </div>
        </div>

        {/* Photo with the tech orbit around it (all screen sizes) */}
        <div className="relative order-1 mb-10 mt-4 flex h-[290px] w-[290px] items-center justify-center sm:h-[335px] sm:w-[335px] md:h-[400px] md:w-[400px] lg:order-2 lg:mt-0 lg:h-[420px] lg:w-[420px] xl:h-[480px] xl:w-[480px]">
          <TechOrbit />

          <div className="group relative h-[200px] w-[200px] animate-[float_6s_ease-in-out_infinite] rounded-full bg-gradient-to-tr from-primary via-secondary to-primary p-[6px] shadow-[0_20px_60px_rgba(59,130,246,0.35)] sm:h-[230px] sm:w-[230px] md:h-[270px] md:w-[270px] lg:h-[290px] lg:w-[290px] xl:h-[330px] xl:w-[330px]">
            {/* Image */}
            <div className="relative h-full w-full overflow-hidden rounded-full bg-base-100 p-2">
              <Image
                src={HERO_PHOTO}
                alt="Tanjid Khan"
                fill
                priority
                sizes="(max-width: 640px) 200px, (max-width: 768px) 230px, (max-width: 1024px) 270px, 330px"
                className="rounded-full object-cover transition-all duration-700 ease-out group-hover:rotate-1 group-hover:scale-105"
              />

              {/* Shine effect */}
              <div className="absolute inset-0 overflow-hidden rounded-full">
                <div className="absolute -left-full top-0 h-full w-1/2 skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-all duration-1000 group-hover:left-[160%]"></div>
              </div>
            </div>

            {/* Glow: a soft gradient instead of a heavy blur, so phones stay smooth */}
            <div
              aria-hidden="true"
              className="absolute -inset-8 -z-10 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-primary)_45%,transparent),transparent)] opacity-70 transition-opacity duration-700 group-hover:opacity-100"
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;



