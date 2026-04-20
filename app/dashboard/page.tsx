"use client";

import Logout from "@/components/logout";
import { motion } from "motion/react";
import Link from "next/link";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black">
      <main className="flex w-full max-w-4xl flex-col items-center justify-center gap-12 px-4 py-2">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3"
        >
          <Link
            href="/"
            className="flex items-center gap-3 font-medium text-white hover:opacity-80 transition-opacity"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 500 500"
              className="h-10 w-10"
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
            <span className="text-2xl font-bold">Better Auth</span>
          </Link>
        </motion.div>

        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold text-white sm:text-5xl">
            Welcome to Your Dashboard
          </h1>
        </motion.div>

        {/* Dashboard Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="w-full max-w-2xl text-center"
        >
          <p className="text-gray-400 mb-6">
            You&apos;re successfully authenticated with Better Auth. This is
            your protected dashboard area.
          </p>

          <div className="flex gap-4 items-center justify-center">
            <Logout />
          </div>
        </motion.div>
      </main>
    </div>
  );
}
