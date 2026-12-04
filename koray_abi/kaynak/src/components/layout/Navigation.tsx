"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { PhoneText } from "@/components/contact/PhoneText";
import { routes } from "@/lib/routes";
import { LogoText } from "./Logo";

type NavCategory = { slug: string; name: string };
type NavService = { slug: string; title: string };
type Menu = "prod" | "svc" | null;

const sideLink = "px-6 py-2.5 text-fg-2 hover:bg-hover hover:text-accent";
const sideToggle = `${sideLink} flex w-full cursor-pointer justify-between border-0 bg-transparent text-left`;
const subList = "ml-6 flex flex-col border-l-2 border-accent bg-sub py-1";
const subLink = "px-4 py-[7px] text-[13px] text-fg-3 hover:text-white";
const mobSub = "py-2 pl-3.5 text-fg-3";
const mobLink = "border-b border-line py-3 text-fg";

function MobGroup({
  label,
  open,
  onToggle,
  children,
}: {
  label: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  const id = useId();
  return (
    <div className="border-b border-line">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={id}
        className="flex w-full cursor-pointer items-center justify-between border-0 bg-transparent py-3 text-left text-fg"
      >
        {label}
        <span aria-hidden className="text-accent">
          {open ? "−" : "+"}
        </span>
      </button>
      {open && (
        <div id={id} className="mb-2 ml-1 flex flex-col border-l-2 border-accent bg-sub py-1">
          {children}
        </div>
      )}
    </div>
  );
}

/** Demo 6 masaüstü (≥1180px) 256px sabit sol menü. */
export function SideNav({
  brand,
  phone,
  categories,
  services,
}: {
  brand: { first: string; second: string; tagline: string };
  phone: string;
  categories: NavCategory[];
  services: NavService[];
}) {
  const pathname = usePathname();
  // Demo 6: ilk açılışta "Ürünler ve Ekipmanlar" alt menüsü açık; gezinince kapanır.
  const [menu, setMenu] = useState<Menu>("prod");
  const prodId = useId();
  const svcId = useId();
  const close = () => setMenu(null);
  const current = (href: string) => (pathname === href ? ("page" as const) : undefined);
  const toggle = (key: Exclude<Menu, null>) => setMenu((m) => (m === key ? null : key));
  const onEscape = (e: React.KeyboardEvent) => {
    if (e.key !== "Escape") return;
    if (menu) {
      const t = document.getElementById(menu === "prod" ? `${prodId}-btn` : `${svcId}-btn`);
      setMenu(null);
      t?.focus();
    }
  };

  return (
    <aside className="sticky top-0 no-scrollbar hidden h-screen w-64 shrink-0 flex-col overflow-y-auto border-r border-line bg-side xl:flex">
      <Link
        href={routes.home}
        onClick={close}
        className="block border-b border-line px-6 pt-[26px] pb-[22px] text-white hover:text-white"
      >
        <div className="font-display text-[24px] leading-none font-bold tracking-[.06em]">
          {brand.first}
        </div>
        <div className="mt-1 text-[11px] tracking-[.3em] text-accent">
          {brand.second} · {brand.tagline}
        </div>
      </Link>
      <nav
        aria-label="Ana menü"
        onKeyDown={onEscape}
        className="flex flex-col py-3 text-[14px] font-medium"
      >
        <Link
          href={routes.home}
          onClick={close}
          aria-current={current(routes.home)}
          className={sideLink}
        >
          Ana Sayfa
        </Link>
        <Link
          href={routes.about}
          onClick={close}
          aria-current={current(routes.about)}
          className={sideLink}
        >
          Kurumsal
        </Link>
        <button
          type="button"
          id={`${prodId}-btn`}
          onClick={() => toggle("prod")}
          aria-expanded={menu === "prod"}
          aria-controls={prodId}
          className={sideToggle}
        >
          <span>Ürünler ve Ekipmanlar</span>
          <span aria-hidden>+</span>
        </button>
        {menu === "prod" && (
          <div id={prodId} className={subList}>
            <Link
              href={routes.catalog}
              onClick={close}
              aria-current={current(routes.catalog)}
              className="px-4 py-[7px] text-[13px] text-accent"
            >
              Tüm ürünler
            </Link>
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={routes.category(c.slug)}
                onClick={close}
                aria-current={current(routes.category(c.slug))}
                className={subLink}
              >
                {c.name}
              </Link>
            ))}
          </div>
        )}
        <button
          type="button"
          id={`${svcId}-btn`}
          onClick={() => toggle("svc")}
          aria-expanded={menu === "svc"}
          aria-controls={svcId}
          className={sideToggle}
        >
          <span>Hizmetler</span>
          <span aria-hidden>+</span>
        </button>
        {menu === "svc" && (
          <div id={svcId} className={subList}>
            {services.map((s) => (
              <Link
                key={s.slug}
                href={routes.service(s.slug)}
                onClick={close}
                aria-current={current(routes.service(s.slug))}
                className={subLink}
              >
                {s.title}
              </Link>
            ))}
          </div>
        )}
        <Link
          href={routes.gallery}
          onClick={close}
          aria-current={current(routes.gallery)}
          className={sideLink}
        >
          Galeri ve Videolar
        </Link>
        <Link
          href={routes.contact}
          onClick={close}
          aria-current={current(routes.contact)}
          className={sideLink}
        >
          İletişim
        </Link>
      </nav>
      <div className="mt-auto flex flex-col gap-2.5 border-t border-line px-6 py-5">
        <div className="text-[12px] text-fg-4">Servis hattı</div>
        <PhoneText phone={phone} className="font-semibold text-white" />
        <Link
          href={routes.contact}
          onClick={close}
          className="on-accent bg-accent p-[11px] text-center text-[14px] font-semibold text-bg hover:bg-white hover:text-bg"
        >
          Teklif Al
        </Link>
      </div>
    </aside>
  );
}

/** Demo 6 mobil/tablet (<1180px) üst çubuk ve açılır menü. */
export function MobileNav({
  categories,
  services,
}: {
  categories: NavCategory[];
  services: NavService[];
}) {
  const [mob, setMob] = useState(false);
  const [group, setGroup] = useState<Menu>(null);
  const mobId = useId();
  const close = () => {
    setMob(false);
    setGroup(null);
  };
  const toggleGroup = (key: Exclude<Menu, null>) => setGroup((g) => (g === key ? null : key));
  // Menü açıkken arkadaki sayfa kaymaz; menü ekranın kalanını kaplar ve kendi içinde kayar.
  useEffect(() => {
    if (!mob) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const onResize = () => window.innerWidth >= 1180 && setMob(false);
    window.addEventListener("resize", onResize);
    return () => {
      root.style.overflow = prev;
      window.removeEventListener("resize", onResize);
    };
  }, [mob]);
  const onEscape = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") close();
  };
  return (
    <div className="sticky top-0 z-20 border-b border-line bg-side xl:hidden" onKeyDown={onEscape}>
      <div className="flex items-center justify-between px-4 py-2.5">
        <Link href={routes.home} onClick={close} className="text-white hover:text-white">
          <LogoText className="text-[22px]" />
        </Link>
        <button
          type="button"
          onClick={() => setMob((v) => !v)}
          aria-expanded={mob}
          aria-controls={mobId}
          aria-label={mob ? "Menüyü kapat" : "Menüyü aç"}
          className="on-accent h-11 w-11 cursor-pointer border-0 bg-accent text-[20px] text-bg"
        >
          ☰
        </button>
      </div>
      {mob && (
        <nav
          id={mobId}
          aria-label="Mobil menü"
          className="absolute inset-x-0 top-full no-scrollbar flex h-[calc(100dvh-100%)] flex-col overflow-y-auto overscroll-contain border-t border-line bg-side px-4 pt-1.5 pb-6 text-[15px]"
        >
          <Link href={routes.home} onClick={close} className={mobLink}>
            Ana Sayfa
          </Link>
          <Link href={routes.about} onClick={close} className={mobLink}>
            Kurumsal
          </Link>
          <MobGroup
            label="Ürünler ve Ekipmanlar"
            open={group === "prod"}
            onToggle={() => toggleGroup("prod")}
          >
            <Link href={routes.catalog} onClick={close} className={`${mobSub} text-accent`}>
              Tüm ürünler
            </Link>
            {categories.map((c) => (
              <Link key={c.slug} href={routes.category(c.slug)} onClick={close} className={mobSub}>
                {c.name}
              </Link>
            ))}
          </MobGroup>
          <MobGroup label="Hizmetler" open={group === "svc"} onToggle={() => toggleGroup("svc")}>
            {services.map((s) => (
              <Link key={s.slug} href={routes.service(s.slug)} onClick={close} className={mobSub}>
                {s.title}
              </Link>
            ))}
          </MobGroup>
          <Link href={routes.gallery} onClick={close} className={mobLink}>
            Galeri ve Videolar
          </Link>
          <Link href={routes.contact} onClick={close} className={mobLink}>
            İletişim
          </Link>
          <Link
            href={routes.contact}
            onClick={close}
            className="on-accent mt-4 bg-accent p-3 text-center font-semibold text-bg hover:text-bg"
          >
            Teklif Al
          </Link>
        </nav>
      )}
    </div>
  );
}
