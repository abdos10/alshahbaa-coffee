export interface NavLink {
  href: string;
  label: string;
}

export const navLinks: NavLink[] = [
  { href: "/", label: "الرئيسية" },
  { href: "/#about", label: "من نحن" },
  { href: "/#products", label: "منتجاتنا" },
  { href: "/coffee-journey", label: "رحلة التصنيع" },
  { href: "/#branches", label: "الفروع" },
  { href: "/#contact", label: "تواصل معنا" },
];
