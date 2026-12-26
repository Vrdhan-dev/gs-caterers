import { site, whatsappLink } from "@/data/site";

export default function FloatingActions() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-white/10 bg-beet-deep p-2 md:hidden">
      <a href={site.phoneHref} className="btn btn-gold">Call</a>
      <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">WhatsApp</a>
    </div>
  );
}
