"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const menuItems = [
  { href: "/", label: "TRANG CHỦ" },
  { href: "/about", label: "GIỚI THIỆU" },
  { href: "/services", label: "LĨNH VỰC HOẠT ĐỘNG" },
  { href: "/projects", label: "DỰ ÁN" },
  { href: "/contact", label: "LIÊN HỆ" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("mobile-nav-active", mobileOpen);
    return () => document.body.classList.remove("mobile-nav-active");
  }, [mobileOpen]);

  return (
    <header id="header" className="header d-flex align-items-center fixed-top">
      <div className="container-fluid container-xl position-relative d-flex align-items-center justify-content-between">
        <Link href="/" className="logo d-flex align-items-center">
          <img src="/assets/img/logo.png" alt="Nguyễn Hùng SG" />
          <h1 className="sitename" />
          <span />
        </Link>

        <nav id="navmenu" className="navmenu">
          <ul>
            {menuItems.map((item) => {
              const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

              return (
                <li key={item.href}>
                  <Link className={isActive ? "active" : ""} href={item.href} onClick={() => setMobileOpen(false)}>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            className={`mobile-nav-toggle d-xl-none bi ${mobileOpen ? "bi-x" : "bi-list"}`}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
          />
        </nav>
      </div>
    </header>
  );
}
