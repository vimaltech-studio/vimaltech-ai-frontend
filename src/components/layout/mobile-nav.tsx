"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { mainNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

export function MobileNav() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [openSubmenu, setOpenSubmenu] = useState<{
    href: string;
    pathname: string;
  } | null>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  const isOpen = openForPath === pathname;
  const openSubmenuHref =
    openSubmenu?.pathname === pathname ? openSubmenu.href : null;

  function closeMenu() {
    setOpenForPath(null);
    setOpenSubmenu(null);
  }

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenForPath(null);
        setOpenSubmenu(null);
        toggleButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className="xl:hidden">
      <button
        ref={toggleButtonRef}
        type="button"
        onClick={() => {
          if (isOpen) {
            closeMenu();
          } else {
            setOpenForPath(pathname);
            setOpenSubmenu(null);
          }
        }}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-panel"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className={cn(
          buttonVariants({ variant: "ghost", size: "icon" }),
          "relative text-foreground"
        )}
      >
        <span
          aria-hidden="true"
          className="flex h-4 w-5 flex-col items-center justify-between"
        >
          <span
            className={cn(
              "block h-0.5 w-5 origin-center rounded-full bg-current transition-all duration-200 ease-out",
              isOpen && "translate-y-[7px] rotate-45"
            )}
          />
          <span
            className={cn(
              "block h-0.5 w-5 rounded-full bg-current transition-all duration-150 ease-out",
              isOpen && "scale-x-0 opacity-0"
            )}
          />
          <span
            className={cn(
              "block h-0.5 w-5 origin-center rounded-full bg-current transition-all duration-200 ease-out",
              isOpen && "-translate-y-[7px] -rotate-45"
            )}
          />
        </span>
      </button>

      {/* Backdrop overlay */}
      <div
        aria-hidden="true"
        onClick={closeMenu}
        className={cn(
          "fixed inset-x-0 bottom-0 top-16 z-40 bg-foreground/20 backdrop-blur-[2px] transition-opacity duration-200 ease-out",
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        )}
      />

      {/* Animated slide-down panel */}
      <div
        id="mobile-navigation-panel"
        aria-hidden={!isOpen}
        className={cn(
          "absolute inset-x-0 top-16 z-50 origin-top border-b border-border bg-background px-4 py-6 shadow-lg transition-all duration-200 ease-out sm:px-6",
          isOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible pointer-events-none -translate-y-2 opacity-0"
        )}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
          {mainNavigation.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            const hasChildren = Boolean(item.children?.length);
            const isSubmenuOpen = openSubmenuHref === item.href;
            const submenuId = `mobile-submenu-${item.label.toLowerCase().replace(/\s+/g, "-")}`;

            return (
              <div key={item.href} className="flex flex-col">
                <div className="flex items-center justify-between gap-1">
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={cn(
                      "flex-1 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-secondary",
                      isActive ? "bg-secondary/80 text-brand" : "text-foreground"
                    )}
                  >
                    {item.label}
                  </Link>

                  {hasChildren ? (
                    <button
                      type="button"
                      onClick={() =>
                        setOpenSubmenu((prev) =>
                          prev?.pathname === pathname && prev.href === item.href
                            ? null
                            : { href: item.href, pathname }
                        )
                      }
                      aria-expanded={isSubmenuOpen}
                      aria-controls={submenuId}
                      aria-label={
                        isSubmenuOpen
                          ? `Collapse ${item.label} submenu`
                          : `Expand ${item.label} submenu`
                      }
                      className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                    >
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          "h-4 w-4 transition-transform duration-200",
                          isSubmenuOpen && "rotate-180"
                        )}
                      />
                    </button>
                  ) : null}
                </div>

                {hasChildren && item.children ? (
                  <div
                    id={submenuId}
                    aria-hidden={!isSubmenuOpen}
                    className={cn(
                      "grid transition-all duration-200 ease-out",
                      isSubmenuOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "invisible grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="ml-4 mt-1 flex flex-col border-l border-border pl-3">
                        {item.children.map((child) => {
                          const isChildActive = pathname === child.href;
                          return (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={closeMenu}
                              aria-current={isChildActive ? "page" : undefined}
                              className={cn(
                                "rounded-md px-3 py-1.5 text-sm transition-colors hover:bg-secondary hover:text-foreground",
                                isChildActive
                                  ? "font-medium text-brand"
                                  : "text-muted-foreground"
                              )}
                            >
                              {child.label}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}

          <div className="mt-4 border-t border-border pt-4">
            <Link
              href={siteConfig.primaryCta.href}
              onClick={closeMenu}
              className={cn(
                buttonVariants({ variant: "brand", size: "default" }),
                "w-full"
              )}
            >
              {siteConfig.primaryCta.label}
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}
