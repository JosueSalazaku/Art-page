import * as React from "react";
import "../styles/global.css";

const links = [
  { href: "/art", label: "Work" },
  { href: "/bio", label: "Bio" },
  { href: "/contact", label: "Contact" },
];

export default function Navigation() {
  const [path, setPath] = React.useState("");

  React.useEffect(() => {
    const update = () => setPath(window.location.pathname);
    update();
    document.addEventListener("astro:page-load", update);
    return () => document.removeEventListener("astro:page-load", update);
  }, []);

  const isActive = (href: string) => path === href || path.startsWith(href + "/");

  return (
    <header className="py-10 border-b accent-border sm:py-14">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
        <a href="/" className="inline-flex items-center gap-2 font-serif text-xl italic sm:text-2xl">
          <span aria-hidden="true" className="accent-fill inline-block size-2 rounded-full" />
          Josué Salazaku
        </a>

        <nav className="flex items-center gap-6 text-sm text-muted-foreground">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-active={isActive(link.href)}
              className="link-underline hover:text-foreground data-[active=true]:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
