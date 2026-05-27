"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  LibraryBig,
  BadgePlus,
  ChevronLeft,
  ChevronRight,
  Filter,
  Pencil,
  Search,
  Share2,
} from "lucide-react";
import { MOCK_CLAIMED_CREDENTIALS } from "@/modules/experience/infrastructure/mock-claimed-credentials";

const event = {
  id: "event-1",
  title: "Tech Innovation Summit USA 2025",
  description:
    "Join us for a spectacular evening at the Annual Gala of Excellence, where we celebrate outstanding achievements in our community. This ceremonial event will take place on June 23, 2025, at the prestigious Central World venue.",
  image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2000&auto=format&fit=crop",
  date: "28 Dec 2025-02 Jan 2026",
  venue: "Central World Bangkok",
  organization: "NASA",
  competitionLevel: "Regional/state",
};

const baseCredentials = Array.from({ length: 8 }, (_, index) => ({
  id: `summit-credential-${index + 1}`,
  title: event.title,
  description:
    "Join us for a spectacular evening at the Annual Gala of Excellence, where we celebrate outstanding achievements in our community in o...",
  issueDate: "Oct 1, 2024",
  organization: "Medalverze",
  type: "Trophy",
}));

export function CredentialCloudContent() {
  const [searchQuery, setSearchQuery] = useState("");

  const credentials = useMemo(() => {
    const seed = baseCredentials.length
      ? baseCredentials
      : MOCK_CLAIMED_CREDENTIALS.map((credential) => ({
          ...credential,
          description: credential.description,
        }));

    return seed.filter((credential) =>
      credential.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="flex min-h-full flex-col gap-4 pb-1 pt-0 md:gap-6 md:pt-3">
      <div className="rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-[0_14px_40px_rgba(35,72,105,0.06)] md:px-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/experience-hub"
            className="inline-flex h-11 w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-base font-medium text-stone-800 shadow-[0_2px_10px_rgba(15,23,42,0.06)] transition hover:bg-slate-50"
          >
            <ArrowLeft size={18} />
            Back
          </Link>

          <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center">
            <button
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-stone-800 shadow-[0_2px_10px_rgba(15,23,42,0.06)] transition hover:bg-slate-50 sm:text-base"
              type="button"
            >
              <Pencil size={18} />
              Edit Event
            </button>
            <button
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-stone-800 shadow-[0_2px_10px_rgba(15,23,42,0.06)] transition hover:bg-slate-50 sm:text-base"
              type="button"
            >
              <Share2 size={18} />
              Share
            </button>
          </div>
        </div>
      </div>

      <section className="rounded-2xl bg-white p-4 shadow-[0_16px_42px_rgba(44,87,120,0.06)] md:p-7">
        <div className="grid gap-6 lg:grid-cols-[390px_1fr] lg:gap-9 xl:grid-cols-[460px_1fr]">
          <div className="min-w-0">
            <div className="relative aspect-[1.56] overflow-hidden rounded-lg bg-slate-100">
              <Image
                src={event.image}
                alt={event.title}
                fill
                priority
                sizes="(min-width: 1280px) 460px, (min-width: 1024px) 390px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="mt-2.5 grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((thumbnail) => (
                <button
                  key={thumbnail}
                  className="relative aspect-[1.56] overflow-hidden rounded-md border border-white bg-slate-100 shadow-[0_2px_8px_rgba(15,23,42,0.08)] ring-1 ring-slate-200/70 transition hover:ring-blue-300"
                  type="button"
                  aria-label={`View event image ${thumbnail}`}
                >
                  <Image
                    src={event.image}
                    alt=""
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="min-w-0 py-2 md:py-5">
            <h1 className="text-2xl font-semibold leading-tight text-[#3C3936] md:text-[34px]">
              {event.title}
            </h1>
            <p className="mt-4 max-w-[72ch] text-sm leading-6 text-[#757575] md:mt-5 md:text-[17px] md:leading-7">
              {event.description}
            </p>

            <div className="my-7 h-px bg-slate-200" />

            <dl className="grid gap-x-16 gap-y-7 sm:grid-cols-2">
              <EventStat label="Held during" value={event.date} />
              <EventStat label="Venue" value={event.venue} />
              <EventStat label="Organization" value={event.organization} />
              <EventStat
                label="Competition level"
                value={event.competitionLevel}
              />
            </dl>
          </div>
        </div>
      </section>

      <section className="flex min-h-0 flex-1 flex-col">
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-3xl font-semibold leading-none text-[#3C3936] md:text-[34px]">
            Credentials
          </h2>
          <button
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#07101c] px-4 text-sm font-semibold text-white shadow-[0_12px_24px_rgba(7,16,28,0.16)] transition hover:bg-[#132033]"
            type="button"
          >
            <LibraryBig size={17} />
            Add Credentials
          </button>
        </div>

        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="relative block min-w-0 flex-1">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Search Credential"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="h-13 w-full rounded-xl border border-slate-200 bg-white/90 pl-11 pr-4 text-base text-stone-700 shadow-[0_2px_10px_rgba(35,72,105,0.05)] outline-none transition placeholder:text-[#757575] focus:border-blue-300 focus:ring-4 focus:ring-blue-100/70"
            />
          </label>
          <button
            className="inline-flex h-13 shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-base font-medium text-stone-800 shadow-[0_2px_10px_rgba(35,72,105,0.05)] transition hover:bg-slate-50"
            type="button"
          >
            <Filter size={20} />
            Filter
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
          {credentials.map((credential) => (
            <CredentialCard key={credential.id} credential={credential} />
          ))}
        </div>

        <div className="mt-7 grid grid-cols-1 gap-3 rounded-2xl bg-white px-4 py-4 shadow-[0_12px_34px_rgba(35,72,105,0.05)] sm:grid-cols-[1fr_auto_1fr] sm:items-center md:px-7">
          <span className="text-center text-sm text-stone-500 sm:text-left">
            Page 1 of 10
          </span>
          <div className="flex items-center justify-center gap-1 sm:gap-4 sm:justify-self-center">
            <button
              className="flex h-9 w-9 items-center justify-center rounded-full text-slate-300 transition hover:bg-slate-50"
              type="button"
              aria-label="Previous page"
            >
              <ChevronLeft size={18} />
            </button>
            {[1, 2, 3].map((page) => (
              <button
                key={page}
                className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-medium transition sm:h-11 sm:w-11 ${
                  page === 1
                    ? "bg-blue-50 text-blue-500"
                    : "text-stone-500 hover:bg-slate-50"
                }`}
                type="button"
              >
                {page}
              </button>
            ))}
            <span className="px-1 text-sm text-stone-500">...</span>
            {[8, 9, 10].map((page) => (
              <button
                key={page}
                className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-medium text-stone-500 transition hover:bg-slate-50 sm:h-11 sm:w-11"
                type="button"
              >
                {page}
              </button>
            ))}
            <button
              className="flex h-9 w-9 items-center justify-center rounded-full text-stone-600 transition hover:bg-slate-50"
              type="button"
              aria-label="Next page"
            >
              <ChevronRight size={18} />
            </button>
          </div>
          <div />
        </div>
      </section>
    </div>
  );
}

function EventStat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-sm font-medium text-[#9E9E9E]">{label}</dt>
      <dd className="mt-2 text-[21px] font-semibold leading-snug text-gray-700">
        {value}
      </dd>
    </div>
  );
}

function CredentialCard({
  credential,
}: {
  credential: (typeof baseCredentials)[number];
}) {
  return (
    <Link
      href={`/credential-cloud/${credential.id}`}
      className="group block rounded-xl bg-white p-2 shadow-[0_10px_28px_rgba(43,91,128,0.06)] ring-1 ring-slate-100 transition hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(43,91,128,0.12)] hover:ring-blue-200"
    >
      <div className="relative min-h-[374px] rounded-lg bg-white px-4 pb-4 pt-[178px]">
        <div className="absolute inset-x-0 top-0 h-[120px] rounded-lg bg-[#e9f4ff]" />
        <div className="absolute right-3 top-3 flex items-center gap-2">
          <span className="rounded-full bg-white/90 px-3 py-1 text-sm font-medium text-blue-500 shadow-[0_3px_10px_rgba(33,92,150,0.15)]">
            {credential.type}
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-blue-500 shadow-[0_3px_10px_rgba(33,92,150,0.15)]">
            <BadgePlus size={15} />
          </span>
        </div>

        <div className="absolute left-4 top-[78px] flex h-[92px] w-[92px] items-center justify-center rounded-full border-2 border-white bg-[#9ec1df] shadow-[0_4px_10px_rgba(33,92,150,0.12)]">
          <TrophyMark />
        </div>

        <h3 className="text-[18px] font-semibold leading-6 text-[#3C3936] transition group-hover:text-blue-600">
          {credential.title}
        </h3>
        <p className="mt-3 min-h-[52px] text-[13px] leading-[18px] text-[#757575]">
          {credential.description}
        </p>

        <div className="my-4 h-px bg-slate-200" />

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-[11px] text-[#757575]">Issued on</p>
            <p className="mt-1 text-sm font-semibold text-stone-800">
              {credential.issueDate}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#757575]">Organization</p>
            <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-stone-800">
              {credential.organization}
              <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-blue-500 text-[9px] leading-none text-white">
                ✓
              </span>
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}

function TrophyMark() {
  return (
    <div className="relative h-14 w-14">
      <div
        className="absolute inset-1 bg-[#262626]"
        style={{
          clipPath:
            "polygon(22% 18%, 48% 2%, 78% 16%, 94% 48%, 78% 86%, 39% 94%, 10% 73%, 5% 38%)",
        }}
      />
      <div
        className="absolute left-4 top-1 h-10 w-8 bg-[#5f5f5f]"
        style={{
          clipPath: "polygon(0 24%, 64% 0, 100% 50%, 39% 100%, 0 68%)",
        }}
      />
      <div
        className="absolute left-7 top-3 h-8 w-7 bg-[#404040]"
        style={{
          clipPath: "polygon(0 0, 100% 26%, 82% 100%, 16% 82%)",
        }}
      />
    </div>
  );
}
