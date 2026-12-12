import Link from "next/link";
import { BreakingTicker } from "./BreakingTicker";
import type { Article } from "@/data/articles";

const topMenu = [
  { id: "menu-item-23", label: "Negocios", href: "/category/business" },
  { id: "menu-item-24", label: "Salud", href: "/category/health" },
  { id: "menu-item-25", label: "Espectáculos", href: "/category/showbiz" },
  { id: "menu-item-26", label: "Política", href: "/category/politics" },
];

export function TopBar({ articles }: { articles: Article[] }) {
  return (
    <div className="toolbar-area toolbar-area-one">
      <div className="container">
        <div className="row w-full">
          <div className="col-lg-6">
            <BreakingTicker articles={articles} />
          </div>
          <div className="col-lg-6">
            <div className="row">
              <div className="col-xs-10">
                <nav className="navnavbar" aria-label="Secciones destacadas">
                  <div className="navbar-menu">
                    <div className="menu-menu-top-container">
                      <ul id="top-menu" className="menu">
                        {topMenu.map((item) => (
                          <li
                            id={item.id}
                            className={`menu-item menu-item-type-taxonomy menu-item-object-category ${item.id}`}
                            key={item.id}
                          >
                            <Link href={item.href}>{item.label}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </nav>
              </div>
              <div className="col-xs-2">
                <ul className="rslanguage-widget">
                  <li id="text-5" className="top language-widget-sec widget widget_text">
                    <div className="textwidget">
                      <ul>
                        <li>
                          <Link href="/">Español</Link>
                          <ul>
                            <li><Link href="/">Japonés</Link></li>
                            <li><Link href="/">Dinamarca</Link></li>
                            <li><Link href="/">Canadá</Link></li>
                          </ul>
                        </li>
                      </ul>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
