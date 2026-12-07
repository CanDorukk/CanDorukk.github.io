import Link from "next/link";
import { PhoneText } from "@/components/contact/PhoneText";
import { listedServices as services } from "@/data/services";
import { site } from "@/data/site";
import { contactEnabled } from "@/lib/contact";
import { routes } from "@/lib/routes";
import { Logo } from "./Logo";

const col = "border-r border-line px-6 py-7";
const heading = "font-semibold text-accent";
const link = "block text-fg-3 hover:text-white";

export function Footer() {
  return (
    <footer className="border-t border-line bg-sub">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] text-[13px] leading-[1.9]">
        <div className="border-r border-line px-page py-7">
          <Logo size="sm" />
          <p className="mt-3 mb-0 leading-[1.6] text-fg-4">{site.footerText}</p>
        </div>
        <div className={col}>
          <div className={heading}>Hizmetler</div>
          {services.map((s) => (
            <Link key={s.slug} href={routes.service(s.slug)} className={link}>
              {s.title}
            </Link>
          ))}
        </div>
        <div className={col}>
          <div className={heading}>Hızlı Bağlantılar</div>
          <Link href={routes.about} className={link}>
            Kurumsal
          </Link>
          <Link href={routes.catalog} className={link}>
            Ürünler ve Ekipmanlar
          </Link>
          <Link href={routes.category("ikinci-el-ekipmanlar")} className={link}>
            İkinci El
          </Link>
          <Link href={routes.kalmar} className={link}>
            Kalmar Makineleri
          </Link>
          <Link href={routes.gallery} className={link}>
            Galeri
          </Link>
        </div>
        <div className="px-6 py-7">
          <div className={heading}>İletişim</div>
          <div className="text-fg">{site.contactPerson}</div>
          <div>
            <PhoneText phone={site.phone} className="text-fg" />
          </div>
          <div>
            {contactEnabled.email ? (
              <a href={`mailto:${site.email}`} className="[overflow-wrap:anywhere] text-fg-3">
                {site.email}
              </a>
            ) : (
              <span className="[overflow-wrap:anywhere] text-fg-3">{site.email}</span>
            )}
          </div>
          <div className="leading-[1.5] text-fg-4">{site.address}</div>
        </div>
      </div>
      <div className="flex flex-wrap justify-between gap-3 border-t border-line px-page py-3.5 text-[12px] text-fg-5">
        <span>{site.copyrightNote}</span>
        <span>
          <Link href={routes.kvkk} className="text-fg-5 hover:text-white">
            KVKK
          </Link>
          {" · "}
          <Link href={routes.cookies} className="text-fg-5 hover:text-white">
            Çerez Politikası
          </Link>
        </span>
      </div>
    </footer>
  );
}
