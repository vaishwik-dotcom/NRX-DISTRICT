import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd, type BreadcrumbItem } from "@/lib/seo";
import { cn } from "@/lib/utils";

export function Breadcrumbs({
  items,
  className,
}: {
  items: BreadcrumbItem[];
  className?: string;
}) {
  const fullTrail: BreadcrumbItem[] =
    items[0]?.path === "/"
      ? items
      : [{ name: "NRX DISTRICT", path: "/" }, ...items];

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(fullTrail)} />
      <nav
        aria-label="Breadcrumb"
        className={cn(
          "border-b border-[#292D29]/70 bg-[#111311]/90",
          className
        )}
      >
        <ol className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-1.5 px-6 py-3 sm:px-10 lg:px-12 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#858B83]">
          {fullTrail.map((crumb, idx) => {
            const isLast = idx === fullTrail.length - 1;
            return (
              <li key={crumb.path} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <ChevronRight
                    aria-hidden="true"
                    className="h-3 w-3 text-[#292D29]"
                  />
                )}
                {isLast ? (
                  <span aria-current="page" className="text-[#B7F529]">
                    {crumb.name}
                  </span>
                ) : (
                  <Link
                    href={crumb.path}
                    className="transition-colors hover:text-[#F1F0E8]"
                  >
                    {crumb.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
