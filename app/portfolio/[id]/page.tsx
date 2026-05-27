"use client";

import { use } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Download, Share2, Medal, Trophy, CircleStar, FileBadge2, CheckCircle2 } from "lucide-react";
import { MOCK_CLAIMED_CREDENTIALS } from "@/modules/experience/infrastructure/mock-claimed-credentials";

export default function CredentialDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const cred = MOCK_CLAIMED_CREDENTIALS.find((c) => c.id === id) ?? null;

  if (!cred) return <div className="p-8 text-center text-slate-500">Credential not found</div>;

  const Icon = cred.type === "Medal" ? Medal : cred.type === "Trophy" ? Trophy : cred.type === "Badge" ? CircleStar : FileBadge2;

  return (
    <div className="min-h-screen bg-[#f8fafc] px-6 py-8">
      <div className="max-w-5xl mx-auto">
        {/* Navigation */}
        <div className="mb-6 flex items-center justify-between">
          <Link href="/portfolio" className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-600 shadow-sm transition hover:bg-slate-50">
            <ArrowLeft size={16} /> Back to Portfolio
          </Link>
          <div className="flex gap-3">
            <button className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-600 shadow-sm transition hover:bg-slate-50">
              <Share2 size={16} /> Share
            </button>
            <button className="inline-flex h-10 items-center gap-2 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white shadow-md transition hover:bg-slate-800">
              <Download size={16} /> Download PDF
            </button>
          </div>
        </div>

        {/* Main Content Card */}
        <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-xl shadow-slate-200/50">
          <div className="flex flex-col md:flex-row">
            {/* Left side: Credential Visual */}
            <div className="w-full md:w-[400px] bg-linear-to-br from-blue-50 to-indigo-50 p-12 flex items-center justify-center border-b md:border-b-0 md:border-r border-slate-100">
              <div className="relative group">
                <div className="absolute -inset-4 rounded-[40px] bg-white/50 blur-xl opacity-0 group-hover:opacity-100 transition duration-500" />
                <div className="relative h-[240px] w-[240px] rounded-[32px] bg-white shadow-2xl flex flex-col items-center justify-center p-8 border-4 border-white">
                  <div className="mb-6 rounded-2xl bg-blue-600 p-6 text-white shadow-lg shadow-blue-200">
                    <Icon size={64} strokeWidth={1.5} />
                  </div>
                  <p className="text-center font-bold text-slate-800 text-lg leading-tight uppercase tracking-widest">{cred.type}</p>
                </div>
                {/* Verified floating badge */}
                <div className="absolute -bottom-4 -right-4 h-14 w-14 rounded-full bg-emerald-500 border-4 border-white flex items-center justify-center text-white shadow-lg">
                  <CheckCircle2 size={24} />
                </div>
              </div>
            </div>

            {/* Right side: Credential Info */}
            <div className="flex-1 p-12">
              <div className="flex items-center gap-2 mb-6">
                <span className="px-3 py-1 rounded-full bg-blue-50 text-[10px] font-bold text-blue-600 uppercase tracking-widest">
                  Verified Credential
                </span>
                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">
                  ID: {cred.credentialCode}
                </span>
              </div>

              <h1 className="text-4xl font-bold text-slate-900 leading-[1.1] mb-2">{cred.title}</h1>
              <p className="text-xl text-slate-500 font-medium mb-8">{cred.organization}</p>

              <div className="grid grid-cols-2 gap-x-12 gap-y-8 mb-10">
                <InfoItem label="Recipient Name" value={cred.recipientName} />
                <InfoItem label="Issue Date" value={cred.issueDate} />
                <InfoItem label="Rank / Achievement" value={cred.rank} />
                <InfoItem label="Credential Type" value={cred.type} />
              </div>

              <div className="space-y-6 pt-8 border-t border-slate-100">
                <div>
                  <h4 className="text-[11px] font-bold text-blue-600 uppercase tracking-widest mb-3">About this Achievement</h4>
                  <p className="text-sm leading-relaxed text-slate-600">{cred.description}</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-6 border border-slate-100">
                  <h4 className="text-[11px] font-bold uppercase tracking-widest mb-3 text-blue-600">Key Learning & Reflection</h4>
                  <p className="text-sm italic leading-relaxed text-slate-600">"{cred.keyLearning}"</p>
                </div>
              </div>

              <div className="mt-10 flex items-center gap-4">
                 <Image src="/app/assets/logos/medalverse-logo.svg" alt="Credential Cloud" width={32} height={32} />
                 <div>
                   <p className="text-xs font-bold text-slate-800">Issued by Credential Cloud</p>
                   <p className="text-[10px] text-blue-600 font-medium">Secured by Blockchain Technology</p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1.5">{label}</p>
      <p className="text-[16px] font-bold text-slate-800 leading-none">{value}</p>
    </div>
  );
}
