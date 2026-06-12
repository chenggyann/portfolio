import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-border/60 px-6 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 text-sm text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.fullName}. Built with Next.js &
          Tailwind CSS.
        </p>
        <a
          href={profile.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono transition-colors hover:text-accent"
        >
          Source on GitHub
        </a>
      </div>
    </footer>
  );
}
