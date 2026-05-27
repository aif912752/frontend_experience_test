"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, LayoutGrid, Cloudy, Goal } from "lucide-react";
import { UserMenuPopover } from "@/components/UserMenuPopover";

type Props = {
  userName: string;
};

function isActive(pathname: string, href: string) {
  if (href === "/experience-hub") {
    return pathname.startsWith("/experience-hub");
  }
  if (href === "/credential-cloud") {
    return pathname.startsWith("/credential-cloud");
  }
  if (href === "/mission-room") {
    return pathname.startsWith("/mission-room");
  }
  return pathname === href;
}

export function AppMainSidebar({ userName }: Props) {
  const pathname = usePathname();

  return (
    <>
      <aside className="relative z-50 hidden w-[86px] shrink-0 flex-col items-center border-r border-slate-200 bg-white px-2 py-4 shadow-sm md:flex">
        <div className="flex w-full justify-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white">
            <Image
              src="/assets/logos/medalverse-logo.svg"
              alt="Medalverse Logo"
              width={26}
              height={26}
              className="h-6 w-6"
            />
          </div>
        </div>

        <div className="flex w-full flex-1 items-center justify-center">
          <nav className="flex w-full flex-col gap-3">
            <SidebarItem
              href="/credential-cloud"
              icon={Cloudy}
              label="Credential Cloud"
              active={isActive(pathname, "/credential-cloud")}
            />
            <SidebarItem
              href="/mission-room"
              icon={Goal}
              label="Mission Room"
              active={isActive(pathname, "/mission-room")}
            />
            <SidebarItem
              href="/experience-hub"
              icon={LayoutGrid}
              label="Experience Hub"
              active={isActive(pathname, "/experience-hub")}
            />
          </nav>
        </div>

        <div className="mt-auto flex flex-col items-center gap-4 pb-1">
          <button
            className="text-slate-500 transition hover:text-slate-700"
            type="button"
            aria-label="Notifications"
          >
            <Bell size={20} />
          </button>
          <UserMenuPopover name={userName} />
        </div>
      </aside>

      <aside className="fixed inset-x-3 bottom-3 z-50 flex h-16 items-center rounded-2xl border border-slate-200 bg-white/95 px-2 py-1 shadow-[0_16px_40px_rgba(15,23,42,0.18)] backdrop-blur md:hidden">
        <nav className="grid w-full grid-cols-3 gap-1">
          <MobileSidebarItem
            href="/credential-cloud"
            icon={Cloudy}
            label="Credential Cloud"
            active={isActive(pathname, "/credential-cloud")}
          />
          <MobileSidebarItem
            href="/mission-room"
            icon={Goal}
            label="Mission Room"
            active={isActive(pathname, "/mission-room")}
          />
          <MobileSidebarItem
            href="/experience-hub"
            icon={LayoutGrid}
            label="Experience Hub"
            active={isActive(pathname, "/experience-hub")}
          />
        </nav>
      </aside>
    </>
  );
}

function SidebarItem({
  href,
  icon: Icon,
  label,
  active = false,
}: {
  href: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group flex w-full flex-col items-center gap-1 rounded-xl px-1 py-2.5 text-center text-caption-caption-sm transition-colors duration-200 ${
        active
          ? "bg-background-bg-brand-primary text-text-brand-primary"
          : "text-text-tertiary hover:bg-background-bg-active hover:text-text-secondary-hover"
      }`}
    >
      <Icon
        size={18}
        className={`transition-colors duration-200 ${
          active
            ? "text-foreground-fg-brand-primary"
            : "text-foreground-fg-secondary group-hover:text-foreground-fg-secondary-hover"
        }`}
      />
      <span>{label}</span>
    </Link>
  );
}

function MobileSidebarItem({
  href,
  icon: Icon,
  label,
  active = false,
}: {
  href: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group flex h-full min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 text-center text-[10px] leading-tight transition-colors duration-200 ${
        active
          ? "bg-background-bg-brand-primary text-text-brand-primary"
          : "text-text-tertiary hover:bg-background-bg-active hover:text-text-secondary-hover"
      }`}
    >
      <Icon
        size={18}
        className={`transition-colors duration-200 ${
          active
            ? "text-foreground-fg-brand-primary"
            : "text-foreground-fg-secondary group-hover:text-foreground-fg-secondary-hover"
        }`}
      />
      <span className="max-w-full whitespace-normal px-0.5">{label}</span>
    </Link>
  );
}
