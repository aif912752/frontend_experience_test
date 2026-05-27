"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, LayoutGrid, Bookmark, Award, Download, Share2 } from "lucide-react";
import { MOCK_CLAIMED_CREDENTIALS } from "@/modules/experience/infrastructure/mock-claimed-credentials";

export default function PortfolioPage() {
  return (
    <div className="px-6 py-8 max-w-7xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">My Portfolio</h1>
          <p className="text-slate-500 mt-1">View and manage your earned credentials.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_CLAIMED_CREDENTIALS.map((cred) => (
          <Link key={cred.id} href={`/portfolio/${cred.id}`}>
            <div className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all hover:border-blue-300 hover:shadow-xl">
              <div className="relative h-48 w-full bg-slate-100">
                <Image src={cred.image} alt={cred.title} fill className="object-cover" />
                <div className="absolute top-4 right-4 h-10 w-10 rounded-xl bg-white/90 backdrop-blur-sm flex items-center justify-center text-blue-600 shadow-sm">
                   <Award size={20} />
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 py-0.5 rounded-lg bg-blue-50 text-[10px] font-bold text-blue-600 uppercase tracking-wider">
                    {cred.type}
                  </span>
                  <span className="text-[10px] font-medium text-slate-400">{cred.issueDate}</span>
                </div>
                <h3 className="font-bold text-slate-800 leading-tight group-hover:text-blue-600 transition-colors">
                  {cred.title}
                </h3>
                <p className="text-xs text-slate-500 mt-2">{cred.organization}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
