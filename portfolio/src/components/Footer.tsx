import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <small>{profile.fullName} · Melbourne, Australia</small>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  );
}
