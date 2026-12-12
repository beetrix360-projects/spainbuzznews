"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type KeyboardEvent } from "react";
import { navigation, type NavItem } from "@/data/navigation";

type MenuMeta = {
  id: string;
  type: string;
  object: string;
  extra: string;
  columns?: number;
  hasChildren?: boolean;
};

const menuMeta: MenuMeta[] = [
  {
    id: "menu-item-3351",
    type: "post_type",
    object: "page",
    extra: "menu-item-home page_item page-item-2972",
    hasChildren: true,
  },
  {
    id: "menu-item-19",
    type: "taxonomy",
    object: "category",
    extra: "",
    columns: 5,
    hasChildren: true,
  },
  {
    id: "menu-item-18",
    type: "taxonomy",
    object: "category",
    extra: "",
    columns: 4,
    hasChildren: true,
  },
  {
    id: "menu-item-13",
    type: "taxonomy",
    object: "category",
    extra: "",
    columns: 5,
    hasChildren: true,
  },
  {
    id: "menu-item-16",
    type: "taxonomy",
    object: "category",
    extra: "",
    columns: 5,
    hasChildren: true,
  },
  { id: "menu-item-15", type: "taxonomy", object: "category", extra: "" },
  { id: "menu-item-17", type: "taxonomy", object: "category", extra: "" },
  {
    id: "menu-item-14",
    type: "taxonomy",
    object: "category",
    extra: "",
    columns: 5,
    hasChildren: true,
  },
  { id: "menu-item-3401", type: "taxonomy", object: "category", extra: "" },
  { id: "menu-item-3402", type: "taxonomy", object: "category", extra: "" },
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

function itemClassName(item: NavItem, index: number, active: boolean, mobile = false) {
  const meta = menuMeta[index] ?? {
    id: `menu-item-${3351 + index}`,
    type: "taxonomy",
    object: "category",
    extra: "",
  };
  const classes = ["menu-item", `menu-item-type-${meta.type}`, `menu-item-object-${meta.object}`];
  if (meta.extra) classes.push(meta.extra);
  if (meta.columns) classes.push("mega", `${meta.columns}-col`, "menu-mega-custom");
  if (meta.hasChildren || item.children?.length || item.featured?.length) classes.push("menu-item-has-children");
  if (active) {
    classes.push("current-menu-item");
    if (index === 0) {
      classes.push("current_page_item", "current-menu-parent", "current_page_parent", "current-page-ancestor");
    }
    classes.push("current-menu-ancestor");
  }
  if (mobile) classes.push(`menu-item-${3351 + index}`);
  else classes.push(meta.id);
  return classes.filter(Boolean).join(" ");
}

function subItemClassName(label: string, hasChildren: boolean) {
  return [
    "menu-item",
    hasChildren ? "menu-item-type-custom menu-item-object-custom" : "menu-item-type-post_type menu-item-object-page",
    hasChildren ? "menu-item-has-children" : "",
    subMenuIds[label] ?? "",
  ].filter(Boolean).join(" ");
}

export function Navbar({
  sticky = false,
  drawerOpen = false,
  onSearchOpen,
  onMenuOpen,
  onMenuClose,
}: {
  sticky?: boolean;
  drawerOpen?: boolean;
  onSearchOpen: () => void;
  onMenuOpen: () => void;
  onMenuClose: () => void;
}) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [hoveredMegaIndex, setHoveredMegaIndex] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(drawerOpen);
  const [mobileSubOpen, setMobileSubOpen] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setMobileMenuOpen(drawerOpen);
  }, [drawerOpen]);

  const isOpen = drawerOpen || mobileMenuOpen;

  const handleOpenDrawer = () => {
    setMobileMenuOpen(true);
    onMenuOpen();
  };

  const handleCloseDrawer = () => {
    setMobileMenuOpen(false);
    onMenuClose();
  };

  const toggleMobileSubmenu = (key: string) => {
    setMobileSubOpen((current) => ({ ...current, [key]: !current[key] }));
  };

  const openSearchOnKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSearchOpen();
    }
  };

  const openMenuOnKey = (event: KeyboardEvent<HTMLAnchorElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleOpenDrawer();
    }
  };

  return (
    <div className={`menu-responsive${sticky ? " sticky" : ""} relative z-[999]`}>
      <div className="inner-contain container relative z-[999]">
        <div className="sidebarmenu-search text-right">
          <div
            className="sticky_search sticky_search_color"
            role="button"
            tabIndex={0}
            aria-label="Buscar noticias"
            onClick={onSearchOpen}
            onKeyDown={openSearchOnKey}
          >
            <i className="darpanicon-search" aria-hidden="true" />
          </div>
        </div>

        <div className="col-menu">
          <nav className="nav navbar" aria-label="Navegación principal">
            <div className="navbar-menu">
              <ul id="primary-menu-single1" className="menu">
                {navigation.map((item, index) => {
                  const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                  const key = `${index}-${item.label}`;
                  const submenuOpen = Boolean(expanded[key]);
                  const hasFeaturedMega = Boolean(item.featured?.length);
                  const isMegaOpen = hasFeaturedMega && hoveredMegaIndex === index;

                  return (
                    <li
                      className={`${itemClassName(item, index, active)} !static`}
                      key={item.label}
                      onMouseEnter={() => {
                        if (hasFeaturedMega) setHoveredMegaIndex(index);
                      }}
                      onMouseLeave={() => {
                        if (hasFeaturedMega) {
                          setHoveredMegaIndex((current) => (current === index ? null : current));
                        }
                      }}
                    >
                      <Link href={item.href} aria-current={active ? "page" : undefined}>
                        {item.label}
                      </Link>

                      {hasFeaturedMega ? (
                        <div
                          style={{
                            display: isMegaOpen ? "block" : "none",
                            backgroundColor: "#1d1e20",
                            zIndex: 9999,
                          }}
                          className="absolute left-0 right-0 top-full z-[9999] w-full border-t border-[#2c2e33] shadow-2xl px-6 py-6"
                        >
                          <div
                            style={{
                              display: "grid",
                              gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
                              gap: "18px",
                            }}
                            className="w-full"
                          >
                            {item.featured?.slice(0, 5).map((feature) => (
                              <Link
                                key={feature.href}
                                href={feature.href}
                                className="group/card block min-w-0 !p-0 !m-0 !bg-transparent !text-left"
                              >
                                <div className="w-full h-[108px] overflow-hidden bg-[#121212] mb-2.5">
                                  <img
                                    src={feature.image}
                                    alt={feature.label}
                                    className="w-full h-full object-cover transition-transform duration-300 group-hover/card:scale-105"
                                  />
                                </div>
                                <span
                                  style={{
                                    fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif',
                                  }}
                                  className="block !text-[13.5px] !font-semibold !leading-[19px] !text-[#FFFFFF] group-hover/card:!text-[#009eed] transition-colors line-clamp-2"
                                >
                                  {feature.label}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      ) : (
                        item.children && (
                          <ul
                            style={{ zIndex: 9999 }}
                            className={`sub-menu${submenuOpen ? " nav-active-menu-container" : ""} !z-[9999]`}
                          >
                            {item.children.map((child) => (
                              <li
                                id={subMenuIds[child.label]}
                                className={subItemClassName(child.label, Boolean(child.children))}
                                key={child.label}
                                onMouseEnter={() => setExpanded((current) => ({ ...current, [key]: true }))}
                                onMouseLeave={() => setExpanded((current) => ({ ...current, [key]: false }))}
                              >
                                <Link href={child.href}>{child.label}</Link>
                                {child.children && (
                                  <ul style={{ zIndex: 9999 }} className="sub-menu !z-[9999]">
                                    {child.children.map((grandchild) => (
                                      <li
                                        id={subMenuIds[grandchild.label]}
                                        className={`menu-item ${subMenuIds[grandchild.label] ?? ""}`.trim()}
                                        key={grandchild.label}
                                      >
                                        <Link href={grandchild.href}>{grandchild.label}</Link>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </li>
                            ))}
                          </ul>
                        )
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </nav>
        </div>

        <div className="nav-link-container mobile-menu-link">
          <a
            href="#primary-menu-single2"
            className="nav-menu-link"
            role="button"
            tabIndex={0}
            aria-expanded={isOpen}
            aria-label="Abrir menú móvil"
            onClick={(event) => {
              event.preventDefault();
              handleOpenDrawer();
            }}
            onKeyDown={openMenuOnKey}
          >
            <span className="hamburger1" />
            <span className="hamburger2" />
            <span className="hamburger3" />
          </a>
        </div>
      </div>

      {/* MOBILE RIGHT-TO-LEFT WHITE SLIDE-OVER DRAWER (< md) */}
      <div
        className={`md:hidden fixed inset-0 z-[10000] transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!isOpen}
      >
        {/* Dark Backdrop */}
        <div
          onClick={handleCloseDrawer}
          className="fixed inset-0 bg-black/75 transition-opacity duration-300"
        />

        {/* Slide-over White Drawer Panel */}
        <aside
          aria-label="Menú móvil"
          style={{ backgroundColor: "#FFFFFF" }}
          className={`fixed top-0 right-0 bottom-0 w-[82%] max-w-[330px] bg-white text-[#222222] shadow-2xl overflow-y-auto transition-transform duration-300 ease-out ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Top Blue Circular Close Button */}
          <div className="px-5 pt-5 pb-3 flex items-center justify-start">
            <button
              type="button"
              onClick={handleCloseDrawer}
              aria-label="Cerrar menú móvil"
              className="w-9 h-9 rounded-full bg-[#009eed] hover:bg-[#0086c9] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <span className="text-[20px] font-bold leading-none" aria-hidden="true">
                ×
              </span>
            </button>
          </div>

          {/* Drawer Navigation List */}
          <ul className="flex flex-col border-t border-[#efefef] !m-0 !p-0 list-none">
            {navigation.map((item, index) => {
              const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              const hasSubItems = Boolean(item.children?.length || item.featured?.length);
              const subKey = `${index}-${item.label}`;
              const isSubExpanded = Boolean(mobileSubOpen[subKey]);

              return (
                <li
                  key={`mobile-drawer-${item.label}-${index}`}
                  className="border-b border-[#efefef] !m-0 !p-0"
                >
                  <div className="flex items-stretch justify-between">
                    <Link
                      href={item.href}
                      onClick={handleCloseDrawer}
                      style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                      className={`flex-1 px-5 py-3.5 text-[14px] font-medium leading-snug transition-colors ${
                        active ? "!text-[#009eed]" : "!text-[#222222] hover:!text-[#009eed]"
                      }`}
                    >
                      {item.label}
                    </Link>

                    {hasSubItems && (
                      <button
                        type="button"
                        onClick={() => toggleMobileSubmenu(subKey)}
                        aria-expanded={isSubExpanded}
                        aria-label={`Desplegar ${item.label}`}
                        className="w-11 my-1 mr-2 bg-[#f3f4f6] hover:bg-[#e5e7eb] text-[#374151] flex items-center justify-center rounded-xs transition-colors cursor-pointer"
                      >
                        <span
                          className={`text-[12px] leading-none transition-transform duration-200 ${
                            isSubExpanded ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        >
                          ⌄
                        </span>
                      </button>
                    )}
                  </div>

                  {hasSubItems && isSubExpanded && (
                    <ul className="bg-[#fafafa] border-t border-[#f1f1f1] py-1.5 !m-0 !p-0 list-none">
                      {item.children?.map((child) => (
                        <li key={`mobile-sub-${child.label}`} className="!m-0 !p-0">
                          <Link
                            href={child.href}
                            onClick={handleCloseDrawer}
                            className="block pl-8 pr-5 py-2 text-[13px] !text-[#333333] hover:!text-[#009eed] transition-colors"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                      {!item.children?.length &&
                        item.featured?.slice(0, 4).map((feature) => (
                          <li key={`mobile-feat-${feature.href}`} className="!m-0 !p-0">
                            <Link
                              href={feature.href}
                              onClick={handleCloseDrawer}
                              className="block pl-8 pr-5 py-2 text-[13px] !text-[#333333] hover:!text-[#009eed] transition-colors"
                            >
                              {feature.label}
                            </Link>
                          </li>
                        ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Bottom Circular Indicator Dots (matching screenshot) */}
          <div className="px-5 py-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-[#f5f5f5] block" />
            <span className="w-8 h-8 rounded-full bg-[#f5f5f5] block" />
            <span className="w-8 h-8 rounded-full bg-[#f5f5f5] block" />
            <span className="w-8 h-8 rounded-full bg-[#f5f5f5] block" />
          </div>
        </aside>
      </div>
    </div>
  );
}