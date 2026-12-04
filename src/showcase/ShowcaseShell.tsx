import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Component, LayoutGrid, Mail, Menu, Moon, Palette, Shapes, Sun, Type, X } from "lucide-react";
import { BrandLogo, Button, Separator } from "@/index";
import { cn } from "@/lib/utils";

const navigation = [
  { to: "/", label: "Overview", icon: LayoutGrid, exact: true },
  { to: "/colors", label: "Colors", icon: Palette },
  { to: "/typography", label: "Typography", icon: Type },
  { to: "/icons", label: "Iconography", icon: Shapes },
  { to: "/components", label: "Components", icon: Component },
  { to: "/email-signatures", label: "Email signatures", icon: Mail },
] as const;

export function ShowcaseShell({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const saved = window.localStorage.getItem("bailani-theme");
    const shouldUseDark = saved === "dark";
    setDark(shouldUseDark);
    document.documentElement.classList.toggle("dark", shouldUseDark);
  }, []);
  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    window.localStorage.setItem("bailani-theme", next ? "dark" : "light");
  };
  const links = (
    <nav aria-label="Design system" className="flex flex-col gap-1">
      {navigation.map(({ to, label, icon: Icon, ...item }) => (
        <Link
          key={to}
          to={to}
          activeOptions={{ exact: "exact" in item && item.exact }}
          activeProps={{ className: "bg-secondary text-secondary-foreground" }}
          inactiveProps={{ className: "text-muted-foreground hover:bg-muted hover:text-foreground" }}
          onClick={() => setMenuOpen(false)}
          className="flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Icon aria-hidden="true" className="size-4" />
          {label}
        </Link>
      ))}
    </nav>
  );
  return (
    <div className="flex h-dvh overflow-hidden bg-background text-foreground">
      <aside className="z-30 hidden w-72 shrink-0 flex-col border-r border-border bg-card p-6 lg:flex">
        <Link to="/" aria-label="Bailani design system overview" className="rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"><BrandLogo size="sm" /></Link>
        <p className="mt-4 text-xs leading-5 text-muted-foreground">A clinical interface language for precision, quality and wellbeing.</p>
        <Separator className="my-6" />
        {links}
        <div className="mt-auto pt-8">
          <Button variant="ghost" size="sm" onClick={toggleTheme} leftIcon={dark ? <Sun /> : <Moon />} className="w-full justify-start" aria-label={dark ? "Use light theme" : "Use dark theme"}>
            {dark ? "Light theme" : "Dark theme"}
          </Button>
          <Separator className="my-4" />
          <div className="flex items-center justify-between text-xs text-muted-foreground"><span>Starter system</span><span className="font-semibold text-steel">v0.1</span></div>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="z-40 flex h-20 shrink-0 items-center justify-between border-b border-border bg-card px-4 lg:hidden">
          <Link to="/" aria-label="Bailani design system overview"><BrandLogo size="sm" /></Link>
          <div className="flex gap-1">
            <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label={dark ? "Use light theme" : "Use dark theme"}>{dark ? <Sun /> : <Moon />}</Button>
            <Button variant="ghost" size="icon" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</Button>
          </div>
        </header>
        {menuOpen && <div className="fixed inset-x-4 top-24 z-40 rounded-lg border border-border bg-card p-3 shadow-lg lg:hidden">{links}</div>}
        <main className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-background">{children}</main>
      </div>
    </div>
  );
}

export function PageHeader({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <header className="border-b border-border pb-8">
      <p className="eyebrow text-steel">{eyebrow}</p>
      <h1 className="type-h1 mt-4">{title}</h1>
      <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground">{description}</p>
    </header>
  );
}

export function PageBody({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-screen-2xl p-5 sm:p-8 lg:p-12", className)}>{children}</div>;
}
