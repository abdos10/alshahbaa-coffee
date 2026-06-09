import Link from "next/link";
import { site } from "@/data/site";
import { navLinks } from "@/data/navigation";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-xl font-bold mb-3">{site.name}</h3>
            <p className="text-sm text-white/70 leading-relaxed">
              خبرة في تصنيع وطحن وتعبئة القهوة منذ {site.foundedYear} في {site.location}.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-brand-gold uppercase tracking-wider mb-3">
              روابط سريعة
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-brand-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-brand-gold uppercase tracking-wider mb-3">
              تواصل معنا
            </h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <span className="block">هاتف: {site.phone}</span>
              </li>
              <li>
                <a
                  href={`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(site.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-gold transition-colors"
                >
                  واتساب: {site.phone}
                </a>
              </li>
              <li>{site.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 text-center text-xs text-white/50">
          &copy; {currentYear} {site.name}. جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  );
}
