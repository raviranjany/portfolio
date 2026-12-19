"use client";

import { profile } from "@/data/profile";

import Link from "next/link";
import {
  ArrowUpRight,
  Download,
  Server,
  Code2,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const roles = [
  "Full Stack JavaScript Developer",
  "Frontend Developer",
  "Backend Developer",
  "MERN Stack Developer",
  "React & Next.js Developer",
  "Problem Solver",
];

const techStack = [
  "React",
  "Next.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "TypeScript",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const interval = setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length);
    }, 3200);

    return () => clearInterval(interval);
  }, [reduceMotion]);

  const currentRole = roles[roleIndex];

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[var(--background)] px-4 pt-28 pb-16 text-[var(--text-primary)] sm:px-6 sm:pt-32 lg:px-8"
    >
      {/* ================= BACKGROUND EFFECTS ================= */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Primary Glow */}
        <div
          className="
            absolute -left-40 top-20
            h-[420px] w-[420px]
            rounded-full
            bg-[var(--glow-primary)]
            opacity-30
            blur-[130px]
          "
        />

        {/* Secondary Glow */}
        <div
          className="
            absolute -right-40 top-32
            h-[420px] w-[420px]
            rounded-full
            bg-[var(--glow-secondary)]
            opacity-30
            blur-[130px]
          "
        />

        {/* Grid */}
        <div
          className="
            grid-background
            absolute inset-0
            opacity-20
            [mask-image:linear-gradient(to_bottom,black,transparent_80%)]
          "
        />
      </div>

      <div className="container-custom relative z-10">
        <div
          className="
            grid grid-cols-1 min-h-[calc(100vh-180px)]
            items-center
            gap-16
            lg:grid-cols-[1.05fr_0.95fr]
            lg:gap-12
            xl:gap-20
          "
        >
          {/* =====================================================
              LEFT SIDE
          ====================================================== */}

          <div className="min-w-0 max-w-3xl">
            {/* Availability */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="
                mb-6 inline-flex items-center gap-2.5
                rounded-full
                border border-[var(--border)]
                bg-[var(--surface)]
                px-4 py-2
                text-sm font-medium
                text-[var(--text-secondary)]
                shadow-sm
              "
            >
              <span className="relative flex h-2.5 w-2.5">
                <span
                  className="
                    absolute inline-flex h-full w-full
                    animate-ping rounded-full
                    bg-[var(--success)] opacity-70
                  "
                />

                <span
                  className="
                    relative inline-flex
                    h-2.5 w-2.5
                    rounded-full
                    bg-[var(--success)]
                  "
                />
              </span>

              Available for opportunities
            </motion.div>

            {/* Greeting */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.1,
              }}
              className="
                mb-2
                text-lg font-medium
                text-[var(--text-secondary)]
                sm:text-xl
              "
            >
              Hi, I&apos;m
            </motion.p>

            {/* =================================================
                NAME
            ================================================== */}

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.15,
              }}
              className="
                text-[clamp(1.75rem,9vw,2.625rem)]
                font-bold
                leading-[1.05]
                tracking-[-0.045em]
                sm:text-6xl
                md:text-7xl
                lg:text-[5.5vw]
                xl:text-[clamp(4rem,5.4vw,4.75rem)]
              "
            >
              Raviranjan{" "}
              <span className="gradient-text">Kumar</span>
            </motion.h1>

            {/* =================================================
                ANIMATED ROLE
            ================================================== */}

            <div
              className="
                mt-5
                min-h-[60px]
                overflow-hidden
                sm:mt-6
                sm:min-h-[52px] lg:min-h-[84px]
              "
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentRole}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={{
                    hidden: {},
                    visible: {
                      transition: {
                        staggerChildren: 0.055,
                      },
                    },
                    exit: {
                      transition: {
                        staggerChildren: 0.025,
                      },
                    },
                  }}
                  className="
                    flex flex-wrap
                    gap-x-2
                    gap-y-1
                  "
                >
                  {currentRole.split(" ").map((word, index) => (
                    <motion.span
                      key={`${currentRole}-${word}-${index}`}
                      variants={{
                        hidden: {
                          opacity: 0,
                          y: 18,
                          filter: "blur(6px)",
                        },
                        visible: {
                          opacity: 1,
                          y: 0,
                          filter: "blur(0px)",
                          transition: {
                            duration: 0.4,
                            ease: "easeOut",
                          },
                        },
                        exit: {
                          opacity: 0,
                          y: -12,
                          filter: "blur(5px)",
                          transition: {
                            duration: 0.2,
                          },
                        },
                      }}
                      className="
                        gradient-text
                        text-xl
                        font-semibold
                        sm:text-2xl
                        md:text-3xl
                        lg:text-4xl
                      "
                    >
                      {word}
                    </motion.span>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Description */}
            <motion.p
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: 0.3,
              }}
              className="
                mt-6
                max-w-2xl
                text-base
                leading-7
                text-[var(--text-muted)]
                sm:text-lg
                sm:leading-8
              "
            >
              I build booking tools, property search interfaces and news apps using React, Next.js and Node.js.
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: 0.4,
              }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              {/* Projects */}
              <Link
                href="/projects"
                className="
                  btn-primary
                  group
                  w-full
                  sm:w-auto
                "
              >
                View Projects

                <ArrowUpRight
                  size={17}
                  className="
                    transition-transform
                    duration-300
                    group-hover:-translate-y-0.5
                    group-hover:translate-x-0.5
                  "
                />
              </Link>

              {/* Resume */}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  btn-secondary
                  group
                  w-full
                  sm:w-auto
                "
              >
                <Download
                  size={17}
                  className="
                    transition-transform
                    duration-300
                    group-hover:translate-y-0.5
                  "
                />

                View Resume
              </a>
            </motion.div>

            {/* Social */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 0.6,
                delay: 0.5,
              }}
              className="mt-8 flex items-center gap-5"
            >
              <span
                className="
                  text-sm font-medium
                  text-[var(--text-muted)]
                "
              >
                Connect
              </span>

              <span
                className="
                  h-px w-8
                  bg-[var(--border)]
                "
              />

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="
                  text-[var(--text-muted)]
                  transition-all duration-300
                  hover:-translate-y-0.5
                  hover:text-[var(--text-primary)]
                "
              >
                <FaGithub size={21} />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="
                  text-[var(--text-muted)]
                  transition-all duration-300
                  hover:-translate-y-0.5
                  hover:text-[var(--primary)]
                "
              >
                <FaLinkedin size={21} />
              </a>
            </motion.div>
          </div>

          {/* =====================================================
              RIGHT SIDE
          ====================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              x: 35,
              scale: 0.97,
            }}
            animate={{
              opacity: 1,
              x: 0,
              scale: 1,
            }}
            transition={{
              duration: 0.8,
              delay: 0.25,
            }}
            className="
              relative mx-auto min-w-0
              w-full
              max-w-[560px]
            "
          >
            {/* Background Glow */}
            <div
              className="
                pointer-events-none
                absolute inset-10
                rounded-full
                bg-[var(--glow-primary)]
                opacity-40
                blur-[100px]
              "
            />

            {/* =================================================
                FLOATING REACT BADGE
            ================================================== */}

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 4,
                repeat: reduceMotion ? 0 : Infinity,
                ease: "easeInOut",
              }}
              className="
                absolute
                -left-3
                top-12
                z-20
                hidden
                items-center
                gap-2
                rounded-xl
                border border-[var(--border)]
                bg-[var(--surface)]
                px-3 py-2
                text-xs font-semibold
                text-[var(--text-secondary)]
                shadow-xl
                sm:flex
                md:-left-8
              "
            >
              <Code2
                size={15}
                className="text-[var(--primary)]"
              />

              React
            </motion.div>

            {/* =================================================
                FLOATING NODE BADGE
            ================================================== */}

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 4.5,
                repeat: reduceMotion ? 0 : Infinity,
                ease: "easeInOut",
              }}
              className="
                absolute
                -right-3
                top-20
                z-20
                hidden
                items-center
                gap-2
                rounded-xl
                border border-[var(--border)]
                bg-[var(--surface)]
                px-3 py-2
                text-xs font-semibold
                text-[var(--text-secondary)]
                shadow-xl
                sm:flex
                md:-right-8
              "
            >
              <Server
                size={15}
                className="text-[var(--secondary)]"
              />

              Node.js
            </motion.div>

            {/* =================================================
                MAIN DEVELOPER CARD
            ================================================== */}

            <div
              className="
                glass-card
                relative
                overflow-hidden
                p-4
                shadow-2xl
                sm:p-5
              "
            >
              {/* Browser Header */}
              <div
                className="
                  flex
                  items-center
                  justify-between
                  border-b
                  border-[var(--border)]
                  pb-4
                "
              >
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400" />
                  <span className="h-3 w-3 rounded-full bg-green-400" />
                </div>

                <div
                  className="
                    flex items-center gap-2
                    text-xs
                    text-[var(--text-muted)]
                  "
                >
                  <span className="hidden sm:inline">
                    portfolio/
                  </span>

                  developer.tsx
                </div>
              </div>

              {/* =================================================
                  CODE WINDOW
              ================================================== */}

              <div
                className="
                  mt-5
                  rounded-xl
                  border
                  border-[var(--border)]
                  bg-[var(--background-secondary)]
                  p-4
                  font-mono
                  text-[11px]
                  leading-6
                  sm:p-5
                  sm:text-xs
                  sm:leading-7
                "
              >
                <div>
                  <span className="text-[var(--secondary)]">
                    const
                  </span>{" "}
                  <span className="text-[var(--accent)]">
                    developer
                  </span>{" "}
                  = {"{"}
                </div>

                <div className="pl-4 sm:pl-5">
                  <span className="text-[var(--text-muted)]">
                    name:
                  </span>{" "}
                  <span className="text-[var(--success)]">
                    &quot;Raviranjan Kumar&quot;
                  </span>
                  ,
                </div>

                <div className="pl-4 sm:pl-5">
                  <span className="text-[var(--text-muted)]">
                    role:
                  </span>{" "}
                  <span className="text-[var(--success)]">
                    &quot;Full Stack Developer&quot;
                  </span>
                  ,
                </div>

                <div className="pl-4 sm:pl-5">
                  <span className="text-[var(--text-muted)]">
                    experience:
                  </span>{" "}
                  <span className="text-[var(--accent)]">
                    &quot;{profile.experience} years&quot;
                  </span>
                  ,
                </div>

                <div className="pl-4 sm:pl-5">
                  <span className="text-[var(--text-muted)]">
                    frontend:
                  </span>{" "}
                  <span className="text-[var(--success)]">
                    [&quot;React&quot;, &quot;Next.js&quot;]
                  </span>
                  ,
                </div>

                <div className="pl-4 sm:pl-5">
                  <span className="text-[var(--text-muted)]">
                    backend:
                  </span>{" "}
                  <span className="text-[var(--success)]">
                    [&quot;Node.js&quot;, &quot;Express.js&quot;]
                  </span>
                  ,
                </div>

                <div className="pl-4 sm:pl-5">
                  <span className="text-[var(--text-muted)]">
                    database:
                  </span>{" "}
                  <span className="text-[var(--success)]">
                    [&quot;MongoDB&quot;, &quot;MySQL&quot;]
                  </span>
                </div>

                <div>{"};"}</div>

                <div className="mt-4">
                  <span className="text-[var(--secondary)]">
                    console
                  </span>
                  .
                  <span className="text-[var(--accent)]">
                    log
                  </span>
                  (developer);

                  <motion.span
                    animate={{ opacity: reduceMotion ? 1 : [0, 1, 0] }}
                    transition={{
                      duration: 1.1,
                      repeat: reduceMotion ? 0 : Infinity,
                    }}
                    className="
                      ml-1
                      inline-block
                      h-3 w-1.5
                      bg-[var(--primary)]
                    "
                  />
                </div>
              </div>

              {/* =================================================
                  TECH STACK
                  BELOW CODE WINDOW
              ================================================== */}

              <div className="mt-5">
                <p
                  className="
                    mb-3
                    text-[10px]
                    font-semibold
                    uppercase
                    tracking-[0.18em]
                    text-[var(--text-muted)]
                  "
                >
                  Tech Stack
                </p>

                <div className="flex flex-wrap gap-2">
                  {techStack.map((tech, index) => (
                    <motion.span
                      key={tech}
                      initial={{
                        opacity: 0,
                        y: 8,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        duration: 0.35,
                        delay: 0.4 + index * 0.07,
                      }}
                      className="
                        rounded-lg
                        border
                        border-[var(--border)]
                        bg-[var(--background-secondary)]
                        px-3
                        py-1.5
                        text-[10px]
                        font-medium
                        text-[var(--text-secondary)]
                        transition-all
                        duration-300
                        hover:border-[var(--primary)]
                        hover:text-[var(--primary)]
                      "
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>

            {/* =================================================
                EXPERIENCE BADGE
            ================================================== */}

            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{
                duration: 4,
                repeat: reduceMotion ? 0 : Infinity,
                ease: "easeInOut",
              }}
              className="
                absolute
                -bottom-5
                left-4
                z-20
                hidden
                min-w-[138px]
                rounded-2xl
                border
                border-[var(--border)]
                bg-[var(--surface)]
                px-4
                py-3
                shadow-2xl
                sm:block
                md:left-[-28px]
              "
            >
              <p
                className="
                  text-xl
                  font-bold
                  leading-none
                  text-[var(--text-primary)]
                "
              >
                {profile.experience}
              </p>

              <p
                className="
                  mt-1
                  whitespace-nowrap
                  text-[10px]
                  text-[var(--text-muted)]
                "
              >
                Years Experience
              </p>
            </motion.div>

            {/* =================================================
                MERN FULL STACK BADGE
            ================================================== */}

            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{
                duration: 4.5,
                repeat: reduceMotion ? 0 : Infinity,
                ease: "easeInOut",
              }}
              className="
                absolute
                -bottom-5
                right-4
                z-20
                hidden
                min-w-[120px]
                rounded-2xl
                border
                border-[var(--border)]
                bg-[var(--surface)]
                px-5
                py-3
                text-center
                shadow-2xl
                sm:block
                md:-right-8
              "
            >
              <p
                className="
                  text-xl
                  font-bold
                  leading-none
                  text-[var(--primary)]
                "
              >
                MERN
              </p>

              <p
                className="
                  mt-1
                  whitespace-nowrap
                  text-[10px]
                  text-[var(--text-muted)]
                "
              >
                Full Stack
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
