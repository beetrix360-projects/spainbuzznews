"use client";

import Link from "next/link";
import { useState, type KeyboardEvent } from "react";
import { navigation, type NavItem } from "@/data/navigation";

const menuIds = [
  "menu-item-3351",
  "menu-item-1183",
  "menu-item-19",
  "menu-item-18",
  "menu-item-13",
  "menu-item-16",
  "menu-item-15",
  "menu-item-17",
  "menu-item-14",
];

const subMenuIds: Record<string, string> = {
  "Inicio": "menu-item-3228",
  "Inicio dos": "menu-item-3230",
  "Inicio tres": "menu-item-3229",
  "Galería uno": "menu-item-1184",
  "Galería dos": "menu-item-1185",
  "Galería tres": "menu-item-1213",
  "Autor": "menu-item-1887",
  "Perfil del autor": "menu-item-1888",
};

const socials = [
  { label: "Facebook", icon: "fa-facebook-f", href: "https://www.facebook.com/rstheme/" },
  { label: "X", icon: "fa-x-twitter", href: "https://twitter.com/theme_rs" },
  { label: "Pinterest", icon: "fa-pinterest-p", href: "https://www.pinterest.com/" },
  { label: "Google+", icon: "fa-google-plus-g", href: "https://www.google.com/" },
];

function DrawerSubmenu({ items, featured, open = false }: { items?: NavItem[]; featured?: NavItem["featured"]; open?: boolean }) {
  if (!items?.length && !featured?.length) return null;

  return (
    <ul className={`sub-menu${open ? " nav-active-menu-container" : ""}`}>
      {items?.map((item) => (
        <li
          id={subMenuIds[item.label]}
          className={[
            "menu-item",
            item.children ? "menu-item-has-children" : "",
            subMenuIds[item.label] ?? "",
          ].filter(Boolean).join(" ")}
          key={item.label}
        >
          <Link href={item.href}>{item.label}</Link>
          {item.children && <DrawerSubmenu items={item.children} open />}
        </li>
      ))}
        {featured?.map((item) => (
          <li id={item.id} className={`menu-item menu-item-type-post_type menu-item-object-post ${item.id}`} key={item.href}>
          <Link href={item.href}>
            <img src={item.image} alt="" width={300} height={172} />
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function DrawerMenu() {
  const [open, setOpen] = useState<Record<string, boolean>>({});

  return (
    <ul id="primary-menu-single2" className="menu">
      {navigation.map((item, index) => {
        const key = `${index}-${item.label}`;
        return (
          <li
            className={[
              "menu-item",
              item.children?.length || item.featured?.length ? "menu-item-has-children" : "",
              item.featured?.length ? `mega ${item.columns ?? 5}-col menu-mega-custom` : "",
              index === 0 ? "current-menu-item current_page_item current-menu-parent current_page_parent current_page_ancestor current-menu-ancestor" : "",
              menuIds[index],
            ].filter(Boolean).join(" ")}
            key={item.label}
          >
            <Link
              href={item.href}
              aria-current={index === 0 ? "page" : undefined}
              onClick={(event) => {
                if (!item.children?.length && !item.featured?.length) return;
                event.preventDefault();
                setOpen((current) => ({ ...current, [key]: !current[key] }));
              }}
            >
              {item.label}
            </Link>
            <DrawerSubmenu items={item.children} featured={item.featured} open={Boolean(open[key])} />
          </li>
        );
      })}
    </ul>
  );
}

export function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const closeOnKey = (event: KeyboardEvent<HTMLAnchorElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onClose();
    }
  };

  return (
    <nav className="nav-container mobile-menu-container" aria-label="Menú móvil">
      <ul className={`sidenav${open ? " nav-active-menu-container" : ""}`}>
        <li className="nav-link-container">
          <a
            href="#primary-menu-single2"
            className="nav-menu-link"
            role="button"
            tabIndex={0}
            aria-label="Cerrar menú móvil"
            onClick={(event) => {
              event.preventDefault();
              onClose();
            }}
            onKeyDown={closeOnKey}
          >
            <span className="hamburger1" />
            <span className="hamburger3" />
          </a>
        </li>
        <li>
          <div className="menu-main-menu-container">
            <DrawerMenu />
          </div>
        </li>
        <li className="social-icon-responsive">
          <ul className="offcanvas_social">
            {socials.map((social) => (
              <li key={social.label}>
                <a href={social.href} aria-label={social.label} target="_blank" rel="noreferrer">
                  <span><i className={`fab ${social.icon}`} aria-hidden="true" /></span>
                </a>
              </li>
            ))}
          </ul>
        </li>
      </ul>
    </nav>
  );
}
