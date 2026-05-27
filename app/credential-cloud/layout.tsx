"use client";

import Image from "next/image";
import { AppMainSidebar } from "@/components/AppMainSidebar";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { StorageWidget } from "@/components/StorageWidget";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [activeTab, setActiveTab] = useState<"portfolio" | "credentials" | "experiences" | "references">("credentials");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="relative h-screen w-full overflow-hidden p-2">
      
      <Image
        src="/app/assets/backgrounds/bg-CredentialCloud.jpg" 
        alt="Main Layout Background"
        quality={100}
        fill
        sizes="100vw"
        style={{
          objectFit: "cover",
          zIndex: 0, 
        }}
      />

      <div className="relative z-10 flex h-full overflow-hidden rounded-2xl shadow-sm">
        <AppMainSidebar userName="User" />
        
        {/* Secondary Sidebar */}
        <aside className="hidden w-[220px] shrink-0 border-r border-slate-200 bg-white/82 backdrop-blur-sm lg:block">
          <div className="flex h-full flex-col p-3">
            {/* Header */}
            <div className="mb-4 flex items-center justify-between rounded-2xl bg-white px-3 py-2.5">
              <h2 className="text-base font-medium text-stone-800">
                Credential Cloud
              </h2>
              <button type="button" className="text-slate-500 hover:text-slate-700">
                <Menu size={18} />
              </button>
            </div>

            <nav className="space-y-1">
              <SidebarItem
                icon={<PortfolioIcon />}
                label="Portfolios"
                active={activeTab === "portfolio"}
                onClick={() => setActiveTab("portfolio")}
              />
              <SidebarItem
                icon={<CredentialsIcon />}
                label="Credentials"
                active={activeTab === "credentials"}
                onClick={() => setActiveTab("credentials")}
              />
              <SidebarItem
                icon={<ExperiencesIcon />}
                label="Experiences"
                active={activeTab === "experiences"}
                onClick={() => setActiveTab("experiences")}
              />
              <SidebarItem
                icon={<ReferencesIcon />}
                label="References"
                active={activeTab === "references"}
                onClick={() => setActiveTab("references")}
              />
            </nav>

            <div className="mt-auto">
              <StorageWidget />
            </div>
          </div>
        </aside>

        <main className="flex min-w-0 flex-1 overflow-hidden px-0 md:px-1.5">
          <div className="min-w-0 flex-1 overflow-auto rounded-3xl px-2 pb-24 md:pb-2">
            <div className="mb-2 flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm lg:hidden">
              <h2 className="text-base font-medium text-[#3C3936]">
                Credential Cloud
              </h2>
              <button
                type="button"
                className="text-[#757575] hover:text-slate-700"
                aria-label="Open menu"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <Menu size={18} />
              </button>
            </div>
            {children}
          </div>
        </main>
      </div>

      {isMobileMenuOpen ? (
        <div className="fixed inset-0 z-[9999] lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-slate-950/25"
            aria-label="Close menu"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <aside className="absolute right-3 top-3 flex max-h-[calc(100vh-24px)] w-[280px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
              <h2 className="text-base font-medium text-[#3C3936]">
                Credential Cloud
              </h2>
              <button
                type="button"
                className="text-[#757575] hover:text-slate-700"
                aria-label="Close menu"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-3">
              <nav className="space-y-1">
                <SidebarItem
                  icon={<PortfolioIcon />}
                  label="Portfolios"
                  active={activeTab === "portfolio"}
                  onClick={() => {
                    setActiveTab("portfolio");
                    setIsMobileMenuOpen(false);
                  }}
                />
                <SidebarItem
                  icon={<CredentialsIcon />}
                  label="Credentials"
                  active={activeTab === "credentials"}
                  onClick={() => {
                    setActiveTab("credentials");
                    setIsMobileMenuOpen(false);
                  }}
                />
                <SidebarItem
                  icon={<ExperiencesIcon />}
                  label="Experiences"
                  active={activeTab === "experiences"}
                  onClick={() => {
                    setActiveTab("experiences");
                    setIsMobileMenuOpen(false);
                  }}
                />
                <SidebarItem
                  icon={<ReferencesIcon />}
                  label="References"
                  active={activeTab === "references"}
                  onClick={() => {
                    setActiveTab("references");
                    setIsMobileMenuOpen(false);
                  }}
                />
              </nav>

              <div className="mt-auto pt-6">
                <StorageWidget />
              </div>
            </div>
          </aside>
        </div>
      ) : null}
      
    </div>
  );
}

function SidebarItem({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors ${
        active
          ? "bg-blue-50 text-blue-600"
          : "text-[#757575] hover:bg-slate-50 hover:text-stone-800"
      }`}
    >
      <span className={active ? "text-blue-600" : "text-stone-400"}>{icon}</span>
      <span>{label}</span>
    </button>
  );
}

// Icons
function PortfolioIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M15.75 4.5H2.25C1.83579 4.5 1.5 4.83579 1.5 5.25V14.25C1.5 14.6642 1.83579 15 2.25 15H15.75C16.1642 15 16.5 14.6642 16.5 14.25V5.25C16.5 4.83579 16.1642 4.5 15.75 4.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 4.5V3.75C12 3.35218 11.842 2.97064 11.5607 2.68934C11.2794 2.40804 10.8978 2.25 10.5 2.25H7.5C7.10218 2.25 6.72064 2.40804 6.43934 2.68934C6.15804 2.97064 6 3.35218 6 3.75V4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CredentialsIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M9 11.25C10.6569 11.25 12 9.90685 12 8.25C12 6.59315 10.6569 5.25 9 5.25C7.34315 5.25 6 6.59315 6 8.25C6 9.90685 7.34315 11.25 9 11.25Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 1.5C7.4087 1.5 5.88258 2.13214 4.75736 3.25736C3.63214 4.38258 3 5.9087 3 7.5V15L9 12.75L15 15V7.5C15 5.9087 14.3679 4.38258 13.2426 3.25736C12.1174 2.13214 10.5913 1.5 9 1.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ExperiencesIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M2.25 6.75H15.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2.25 6.75V14.25C2.25 14.4489 2.32902 14.6397 2.46967 14.7803C2.61032 14.921 2.80109 15 3 15H15C15.1989 15 15.3897 14.921 15.5303 14.7803C15.671 14.6397 15.75 14.4489 15.75 14.25V6.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6 9.75H12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.25 3H12.75L15.75 6.75H2.25L5.25 3Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ReferencesIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M3.75 4.5H14.25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.75 9H14.25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.75 13.5H14.25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
