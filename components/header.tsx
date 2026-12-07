"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const scrollToSection = (id: string) => {
    // If we're on the homepage, just scroll
    if (pathname === "/") {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        setMobileMenuOpen(false);
      }
    } else {
      // If we're on another page, navigate to homepage with hash
      router.push(`/#${id}`);
      setMobileMenuOpen(false);
    }
  };

  const products: NavItem[] = [
    { name: "Teko", href: "/teko" },
    { name: "Vysion", href: "/vysion" },
  ];

  const services: NavItem[] = [
    {
      name: "Desenvolvimento de software",
      href: "/servicos/desenvolvimento-de-software",
    },
    { name: "Sites e landing pages", href: "/servicos/sites-e-landing-pages" },
    {
      name: "Consultoria e Automação",
      href: "/servicos/consultoria-automacao",
    },
    { name: "Agentes de IA", href: "/servicos/agentes-ia" },
    { name: "GEO", href: "/servicos/geo" },
    { name: "Dados e Dashboards", href: "/servicos/dados-dashboards" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-1 sm:gap-2 flex-shrink-0"
          >
            <Image
              src="/icone-steffer.png"
              alt="Logo Steffer - Consultoria de IA e Automação"
              width={32}
              height={32}
              className="w-7 h-7 sm:w-8 sm:h-8"
            />
            <span className="text-lg sm:text-2xl font-bold text-primary truncate">
              STEFFER
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            <Link
              href="/"
              className="text-sm text-foreground/80 hover:text-primary transition-colors whitespace-nowrap"
            >
              Home
            </Link>
            <Link
              href="/sobre"
              className="text-sm text-foreground/80 hover:text-primary transition-colors whitespace-nowrap"
            >
              Sobre
            </Link>
            <Link
              href="/blog"
              className="text-sm text-foreground/80 hover:text-primary transition-colors whitespace-nowrap"
            >
              Blog
            </Link>

            <DesktopNavDropdown label="Produtos" items={products} />
            <DesktopNavDropdown label="Serviços" items={services} />

            <Link
              href="/clientes"
              className="text-sm text-foreground/80 hover:text-primary transition-colors whitespace-nowrap"
            >
              Clientes
            </Link>

            <Button
              asChild
              variant="outline"
              className="border-primary/50 text-foreground hover:bg-primary/10 font-semibold text-sm px-4 py-2 whitespace-nowrap"
            >
              <Link href="/diagnostico-gratuito">Diagnóstico gratuito</Link>
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden text-foreground flex-shrink-0"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 flex flex-col gap-3">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="text-foreground/80 hover:text-primary transition-colors text-sm font-medium"
            >
              Home
            </Link>
            <Link
              href="/sobre"
              onClick={() => setMobileMenuOpen(false)}
              className="text-foreground/80 hover:text-primary transition-colors text-sm font-medium"
            >
              Sobre
            </Link>
            <Link
              href="/blog"
              onClick={() => setMobileMenuOpen(false)}
              className="text-foreground/80 hover:text-primary transition-colors text-sm font-medium"
            >
              Blog
            </Link>

            <MobileNavGroup label="Produtos" items={products} onNavigate={() => setMobileMenuOpen(false)} />
            <MobileNavGroup label="Serviços" items={services} onNavigate={() => setMobileMenuOpen(false)} />

            <Link
              href="/clientes"
              onClick={() => setMobileMenuOpen(false)}
              className="text-foreground/80 hover:text-primary transition-colors text-sm font-medium"
            >
              Clientes
            </Link>

            <Button
              asChild
              variant="outline"
              className="border-primary/50 text-foreground hover:bg-primary/10 font-semibold text-sm w-full"
            >
              <Link href="/diagnostico-gratuito" onClick={() => setMobileMenuOpen(false)}>
                Diagnóstico gratuito
              </Link>
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}

type NavItem = { name: string; href: string };

// Opens on hover and on click/Enter, so keyboard users can reach the items too.
// Closes when the mouse or the focus leaves the whole group.
function DesktopNavDropdown({ label, items }: { label: string; items: NavItem[] }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 text-sm text-foreground/80 hover:text-primary transition-colors py-2 whitespace-nowrap"
      >
        {label}
        <ChevronDown
          size={16}
          aria-hidden="true"
          className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {/* Invisible bridge to prevent dropdown from closing */}
      <div className="absolute top-full left-0 w-full h-2" />

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-64 bg-card border border-border rounded-lg shadow-xl overflow-hidden">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block px-4 py-3 text-sm text-foreground/80 hover:bg-primary/10 hover:text-primary transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function MobileNavGroup({
  label,
  items,
  onNavigate,
}: {
  label: string;
  items: NavItem[];
  /** Closes the mobile menu after a link is chosen */
  onNavigate: () => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between text-foreground/80 hover:text-primary transition-colors text-sm font-medium text-left"
      >
        {label}
        <ChevronDown
          size={16}
          aria-hidden="true"
          className={`transition-transform flex-shrink-0 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="pl-3 flex flex-col gap-2 border-l-2 border-primary/30">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className="text-sm text-foreground/70 hover:text-primary transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
