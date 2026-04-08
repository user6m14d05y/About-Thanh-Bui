import { Link, useLocation } from "wouter";

const links = [
  { label: "Home", href: "/" },
  { label: "Studio", href: "/studio" },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/journal" },
  { label: "Reach Us", href: "/about#contact" },
];

export default function Navbar() {
  const [location] = useLocation();

  return (
    <nav className="relative z-20">
      <div className="flex flex-row justify-between items-center px-8 py-6 max-w-7xl mx-auto">
        <Link href="/">
          <span
            className="text-3xl tracking-tight text-foreground cursor-pointer"
            style={{ fontFamily: "Instrument Serif, serif" }}
          >
            Velorah<sup className="text-xs">®</sup>
          </span>
        </Link>

        <div className="hidden md:flex flex-row items-center gap-8">
          {links.map((link) => {
            const isActive =
              link.href === "/"
                ? location === "/"
                : location.startsWith(link.href.split("#")[0]);
            return (
              <Link key={link.label} href={link.href}>
                <span
                  className={`text-sm transition-colors cursor-pointer ${
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                </span>
              </Link>
            );
          })}
        </div>

        <Link href="/about#contact">
          <button className="liquid-glass rounded-full px-6 py-2.5 text-sm text-foreground transition-transform hover:scale-[1.03] cursor-pointer">
            Begin Journey
          </button>
        </Link>
      </div>
    </nav>
  );
}
