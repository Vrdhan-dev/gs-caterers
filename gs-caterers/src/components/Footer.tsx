import Link from "next/link";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-beet-deep px-5 py-8 text-sm text-white/75">
      <div className="wrap flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <p>&copy; {new Date().getFullYear()} {site.name}, Ambala Cantt</p>
        {site.social.length > 0 && (
          <ul className="flex gap-4">
            {site.social.map((s) => (
              <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-marigold">{s.label}</a></li>
            ))}
          </ul>
        )}
        <p>
          <Link href="/privacy" className="hover:text-marigold">Privacy policy</Link> | Website by Vrdhan Digital Marketing & PR
        </p>
      </div>
    </footer>
  );
}
