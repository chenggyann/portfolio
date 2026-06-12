"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/data";

function useTypingEffect(words: string[]) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    const atFull = text === current;
    const atEmpty = text === "";

    let delay = deleting ? 45 : 90;
    if (!deleting && atFull) delay = 1600; // pause at full word
    if (deleting && atEmpty) delay = 300;

    const timeout = setTimeout(() => {
      if (!deleting && atFull) {
        setDeleting(true);
      } else if (deleting && atEmpty) {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      } else {
        setText(
          current.substring(0, deleting ? text.length - 1 : text.length + 1)
        );
      }
    }, delay);

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words]);

  return text;
}

export default function Hero() {
  const typed = useTypingEffect(profile.roles);

  return (
    <header
      id="home"
      className="relative flex min-h-screen items-center px-6"
    >
      {/* soft background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-24 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]"
      />

      <div className="mx-auto w-full max-w-5xl">
        <p className="mb-4 font-mono text-sm text-accent">Hi, my name is</p>
        <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">
          {profile.name}.
        </h1>
        <h2 className="mt-3 text-3xl font-semibold text-muted sm:text-5xl">
          I&apos;m a <span className="gradient-text">{typed}</span>
          <span className="caret text-accent">|</span>
        </h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          {profile.tagline}
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5"
          >
            View my work
          </a>
          <a
            href="#contact"
            className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            Get in touch
          </a>
        </div>
      </div>
    </header>
  );
}
