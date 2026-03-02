import Link from "next/link";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/all-games", label: "All Games" },
  { href: "/plans", label: "Plans & Benefits" }
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand">
          <span className="brand-dot" />
          <span className="brand-text">NextPlay Discover</span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
