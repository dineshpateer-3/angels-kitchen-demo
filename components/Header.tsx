"use client";

import { Menu, Moon, Phone, Sun, X } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { business, callHref, whatsappHref } from "@/lib/business-config";

type HeaderProps = {
  theme: "dark" | "light";
  onThemeToggle: () => void;
};

export function Header({ theme, onThemeToggle }: HeaderProps) {
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);
  const isLight = theme === "light";

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-lg border px-4 py-3 shadow-soft backdrop-blur-xl transition-colors ${
          isLight
            ? "border-cocoa/15 bg-cream/88 text-cocoa"
            : "border-white/35 bg-cocoa/82 text-cream"
        }`}
      >
        <a href="#top" className="focus-ring flex items-center gap-3 rounded-md" onClick={close}>
          <span className={`grid size-10 place-items-center rounded-lg text-lg font-black text-berry ${isLight ? "bg-white" : "bg-cream"}`}>
            A
          </span>
          <span className="leading-tight">
            <span className="block font-display text-xl font-semibold tracking-normal">
              {business.name}
            </span>
            <span className={`block text-xs uppercase tracking-[0.22em] ${isLight ? "text-cocoa/58" : "text-cream/70"}`}>
              Bakery & cakes
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {business.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`focus-ring rounded-md text-sm font-medium transition ${
                isLight ? "text-cocoa/72 hover:text-cocoa" : "text-cream/82 hover:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={onThemeToggle}
            className={`focus-ring inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
              isLight
                ? "border-cocoa/15 text-cocoa hover:bg-white"
                : "border-cream/25 text-cream hover:bg-cream/10"
            }`}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
            {theme === "dark" ? "Light" : "Dark"}
          </button>
          <a
            href={callHref}
            className={`focus-ring inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
              isLight
                ? "border-cocoa/15 text-cocoa hover:bg-white"
                : "border-cream/25 text-cream hover:bg-cream/10"
            }`}
          >
            <Phone className="size-4" />
            Call Now
          </a>
          <a
            href={whatsappHref}
            className="focus-ring inline-flex items-center gap-2 rounded-full bg-berry px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-berry/25 transition hover:bg-[#9f2d3f]"
            target="_blank"
            rel="noreferrer"
          >
            Order on WhatsApp
          </a>
        </div>

        <button
          type="button"
          className={`focus-ring grid size-10 place-items-center rounded-full border lg:hidden ${
            isLight ? "border-cocoa/15 text-cocoa" : "border-cream/20 text-cream"
          }`}
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </motion.div>

      {open ? (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-2 max-w-6xl rounded-lg border border-cocoa/10 bg-cream p-3 shadow-soft lg:hidden"
        >
          <nav className="grid gap-1">
            {business.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={close}
                className="focus-ring rounded-md px-3 py-3 text-sm font-semibold text-cocoa hover:bg-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                onThemeToggle();
                close();
              }}
              className="focus-ring rounded-full border border-cocoa/15 px-4 py-3 text-center text-sm font-bold text-cocoa"
            >
              {theme === "dark" ? "Switch to Light" : "Switch to Dark"}
            </button>
            <a
              href={whatsappHref}
              onClick={close}
              className="focus-ring rounded-full bg-berry px-4 py-3 text-center text-sm font-bold text-white"
              target="_blank"
              rel="noreferrer"
            >
              Order on WhatsApp
            </a>
            <a
              href={callHref}
              onClick={close}
              className="focus-ring rounded-full border border-cocoa/15 px-4 py-3 text-center text-sm font-bold text-cocoa"
            >
              Call Now
            </a>
          </div>
        </motion.div>
      ) : null}
    </header>
  );
}
