import Link from "next/link";
import { profile } from "@/lib/data";

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="wordmark">
          <span aria-hidden="true" className="monogram">L<span>.</span></span>
          <span>{profile.name}</span>
        </Link>
        <nav aria-label="Main navigation">
          <Link href="/#work">Work</Link>
          <Link href="/#about">About</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
        <a className="header-github" href={profile.github}>GitHub</a>
      </div>
    </header>
  );
}
