"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavigationItem = {
  label: string;
  href: string;
  icon: "suite" | "people" | "skills" | "cards" | "scan" | "talent" | "match" | "matrix" | "actions" | "market" | "plan";
  section: "Basis" | "Skills" | "Inzicht";
  disabled?: boolean;
  aliases?: string[];
};

const navigationItems: NavigationItem[] = [
  { label: "Suite overzicht", href: "/", icon: "suite", section: "Basis" },
  { label: "Medewerkers", href: "/medewerkers", icon: "people", section: "Basis" },
  { label: "Skills", href: "/skills", icon: "skills", section: "Skills" },
  { label: "Skillkaarten", href: "/skillkaarten", icon: "cards", section: "Skills" },
  { label: "Skillscans", href: "/skillscans", icon: "scan", section: "Skills" },
  { label: "Vlootschouw", href: "/vlootschouw", icon: "talent", section: "Inzicht" },
  { label: "Acties", href: "/rapportages/acties", icon: "actions", section: "Inzicht" },
  { label: "Matching", href: "/matching", icon: "match", section: "Inzicht" },
  { label: "Skills Matrix", href: "/rapportages/skills-matrix", icon: "matrix", section: "Inzicht" },
  { label: "Marketplace", href: "#", icon: "market", section: "Inzicht", disabled: true },
  { label: "Planning", href: "#", icon: "plan", section: "Inzicht", disabled: true },
];

const sectionLabels = ["Basis", "Skills", "Inzicht"] as const;

function isActive(item: NavigationItem, pathname: string) {
  if (item.href === "/") {
    return pathname === "/";
  }

  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

function getCurrentItem(pathname: string) {
  return (
    navigationItems
      .filter((item) => !item.disabled && isActive(item, pathname))
      .sort((a, b) => b.href.length - a.href.length)[0] ?? navigationItems[0]
  );
}

function getBreadcrumbs(pathname: string) {
  const current = getCurrentItem(pathname);
  const crumbs = [{ label: "Suite", href: "/" }];

  if (current.href !== "/") {
    crumbs.push({ label: current.label, href: current.href });
  }

  if (pathname.includes("/nieuw")) {
    crumbs.push({ label: "Nieuw", href: pathname });
  } else if (pathname.includes("/bewerken")) {
    crumbs.push({ label: "Bewerken", href: pathname });
  } else if (pathname.split("/").filter(Boolean).length > current.href.split("/").filter(Boolean).length) {
    crumbs.push({ label: "Detail", href: pathname });
  }

  return crumbs;
}

function NavIcon({ icon }: Readonly<{ icon: NavigationItem["icon"] }>) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 2,
  };

  return (
    <svg aria-hidden="true" className="navSvg" viewBox="0 0 24 24">
      {icon === "suite" ? <path {...common} d="M4 5h16M4 12h16M4 19h10" /> : null}
      {icon === "people" ? <><path {...common} d="M16 21v-2a4 4 0 0 0-8 0v2" /><circle {...common} cx="12" cy="7" r="4" /><path {...common} d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></> : null}
      {icon === "skills" ? <><path {...common} d="M12 3v18M5 8h14M7 16h10" /><circle {...common} cx="12" cy="12" r="9" /></> : null}
      {icon === "cards" ? <><rect {...common} x="4" y="4" width="16" height="14" rx="2" /><path {...common} d="M8 8h8M8 12h5" /></> : null}
      {icon === "scan" ? <><path {...common} d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M20 17v2a1 1 0 0 1-1 1h-2M7 20H5a1 1 0 0 1-1-1v-2" /><path {...common} d="M8 12h8M12 8v8" /></> : null}
      {icon === "talent" ? <><path {...common} d="m12 3 3 6 6 .8-4.5 4.4 1.1 6.3L12 17.4 6.4 20.5l1.1-6.3L3 9.8 9 9z" /></> : null}
      {icon === "match" ? <><path {...common} d="M7 7h10M7 17h10" /><path {...common} d="m15 5 2 2-2 2M9 15l-2 2 2 2" /></> : null}
      {icon === "matrix" ? <><path {...common} d="M4 4h16v16H4zM4 10h16M4 16h16M10 4v16M16 4v16" /></> : null}
      {icon === "actions" ? <><path {...common} d="M9 11l3 3L22 4" /><path {...common} d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></> : null}
      {icon === "market" ? <><path {...common} d="M4 9h16l-2 11H6zM8 9a4 4 0 0 1 8 0" /></> : null}
      {icon === "plan" ? <><path {...common} d="M8 2v4M16 2v4M4 8h16M5 4h14a1 1 0 0 1 1 1v15H4V5a1 1 0 0 1 1-1z" /></> : null}
    </svg>
  );
}

export function AppShell({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const breadcrumbs = getBreadcrumbs(pathname);

  return (
    <main className="shell">
      <aside className="sidebar">
        <Link className="brand" href="/">
          <span className="brandMark">SN</span>
          <span>
            SkillsNavigator
            <small>Workforce Intelligence</small>
          </span>
        </Link>
        <nav aria-label="Hoofdnavigatie">
          {sectionLabels.map((section) => (
            <div className="navSection" key={section}>
              <span className="navSectionLabel">{section}</span>
              {navigationItems
                .filter((item) => item.section === section)
                .map((item) => {
                  const active = isActive(item, pathname);
                  const className = ["navItem", active ? "active" : "", item.disabled ? "disabled" : ""]
                    .filter(Boolean)
                    .join(" ");

                  if (item.disabled) {
                    return (
                      <span aria-disabled="true" className={className} key={item.label}>
                        <span className="navIcon"><NavIcon icon={item.icon} /></span>
                        <span>{item.label}</span>
                      </span>
                    );
                  }

                  return (
                    <Link aria-current={active ? "page" : undefined} className={className} href={item.href} key={item.label}>
                      <span className="navIcon"><NavIcon icon={item.icon} /></span>
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
            </div>
          ))}
        </nav>
      </aside>
      <section className="content">
        <div className="breadcrumbs" aria-label="Breadcrumb">
          {breadcrumbs.map((crumb, index) => (
            <span key={`${crumb.href}-${index}`}>
              {index < breadcrumbs.length - 1 ? <Link href={crumb.href}>{crumb.label}</Link> : crumb.label}
            </span>
          ))}
        </div>
        {children}
      </section>
    </main>
  );
}
