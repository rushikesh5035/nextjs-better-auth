"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "motion/react";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black">
      <main className="flex w-full max-w-3xl flex-col items-center justify-center gap-12 px-4 py-16">
        {/* Logos */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-8"
        >
          {/* Better Auth Logo */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 500 500"
            className="h-18 w-18"
          >
            <path fill="#fff" d="M0 0h500v500H0z" />
            <path
              fill="#000"
              d="M69 121h86.988v259H69zM337.575 121H430v259h-92.425z"
            />
            <path
              fill="#000"
              d="M427.282 121v83.456h-174.52V121zM430 296.544V380H252.762v-83.456z"
            />
            <path fill="#000" d="M252.762 204.455v92.089h-96.774v-92.089z" />
          </svg>

          {/* Next.js Logo */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 180 180"
            className="h-18 w-18"
          >
            <mask
              id="mask0_408_139"
              style={{ maskType: "alpha" }}
              width="180"
              height="180"
              x="0"
              y="0"
              maskUnits="userSpaceOnUse"
            >
              <circle cx="90" cy="90" r="90" fill="black" />
            </mask>
            <g mask="url(#mask0_408_139)">
              <circle cx="90" cy="90" r="90" fill="black" />
              <path
                fill="url(#paint0_linear_408_139)"
                d="M149.508 157.52L69.142 54H54v71.97h12.114V69.384l73.885 95.461a90.304 90.304 0 009.509-7.325z"
              />
              <path fill="url(#paint1_linear_408_139)" d="M115 54h12v72h-12z" />
            </g>
            <defs>
              <linearGradient
                id="paint0_linear_408_139"
                x1="109"
                x2="144.5"
                y1="116.5"
                y2="160.5"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="white" />
                <stop offset="1" stopColor="white" stopOpacity="0" />
              </linearGradient>
              <linearGradient
                id="paint1_linear_408_139"
                x1="121"
                x2="120.799"
                y1="54"
                y2="106.875"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="white" />
                <stop offset="1" stopColor="white" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-3xl font-bold text-white sm:text-5xl"
        >
          Better Auth + Next.js
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-lg text-gray-400 max-w-2xl"
        >
          A modern authentication solution built with Better Auth and Next.js.
          Secure, fast, and easy to use. Get started by signing up or logging
          into your account.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex items-center gap-4"
        >
          <Button asChild size="lg" variant="outline">
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/signup">Sign Up</Link>
          </Button>
        </motion.div>
      </main>
    </div>
  );
}
