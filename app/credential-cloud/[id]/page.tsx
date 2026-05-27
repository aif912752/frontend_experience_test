"use client";

import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, Edit, Share2, Download } from "lucide-react";
import { MOCK_CLAIMED_CREDENTIALS } from "@/modules/experience/infrastructure/mock-claimed-credentials";

export default function CredentialDetailPage() {
  const params = useParams();
  const router = useRouter();
  const credentialId = params.id as string;

  const credential = MOCK_CLAIMED_CREDENTIALS.find((c) => c.id === credentialId);

  if (!credential) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-center">
          <h2 className="text-heading-h3 text-text-primary">Credential not found</h2>
          <button
            onClick={() => router.push("/credential-cloud")}
            className="mt-4 text-body-md-semibold text-text-brand-primary hover:underline"
          >
            Back to Credential Cloud
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col bg-background-bg-primary">
      {/* Header */}
      <div className="border-b border-border-border-secondary bg-white px-6 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => router.push("/credential-cloud")}
            className="flex items-center gap-2 text-body-md-semibold text-text-secondary transition-colors hover:text-text-primary"
          >
            <ArrowLeft size={20} />
            Back
          </button>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 rounded-xl border border-border-border-secondary bg-white px-4 py-2 text-body-sm-semibold text-text-secondary transition-colors hover:bg-background-bg-active">
              <Edit size={16} />
              Edit Event
            </button>
            <button className="flex items-center gap-2 rounded-xl border border-border-border-secondary bg-white px-4 py-2 text-body-sm-semibold text-text-secondary transition-colors hover:bg-background-bg-active">
              <Share2 size={16} />
              Share
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto px-6 py-8">
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Left Column - Credential Image */}
            <div>
              <div className="sticky top-8">
                <div className="overflow-hidden rounded-3xl border border-border-border-secondary bg-white shadow-lg">
                  <div className="relative aspect-[4/3] w-full bg-gradient-to-br from-blue-50 to-blue-100">
                    <Image
                      src={credential.image}
                      alt={credential.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  {/* Thumbnail Gallery */}
                  <div className="flex gap-2 p-4">
                    {[1, 2, 3, 4].map((i) => (
                      <button
                        key={i}
                        className={`relative h-16 w-16 overflow-hidden rounded-lg border-2 transition-all ${
                          i === 1
                            ? "border-border-border-brand"
                            : "border-border-border-secondary hover:border-border-border-primary"
                        }`}
                      >
                        <Image
                          src={credential.image}
                          alt={`Thumbnail ${i}`}
                          fill
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Credential Details */}
            <div>
              <div className="mb-6">
                <h1 className="text-heading-h2 text-text-primary mb-4">
                  {credential.title}
                </h1>
                <p className="text-body-md-regular text-text-secondary">
                  {credential.description}
                </p>
              </div>

              {/* Credential Information */}
              <div className="space-y-6">
                {/* Held During */}
                <div className="rounded-2xl border border-border-border-secondary bg-white p-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-body-sm-regular text-text-tertiary mb-2">
                        Held during
                      </h3>
                      <p className="text-body-md-semibold text-text-primary">
                        {credential.issueDate}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-body-sm-regular text-text-tertiary mb-2">
                        Venue
                      </h3>
                      <p className="text-body-md-semibold text-text-primary">
                        {credential.eventName}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Organization */}
                <div className="rounded-2xl border border-border-border-secondary bg-white p-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-body-sm-regular text-text-tertiary mb-2">
                        Organization
                      </h3>
                      <div className="flex items-center gap-2">
                        <p className="text-body-md-semibold text-text-primary">
                          {credential.organization}
                        </p>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M5.33333 8L7.33333 10L10.6667 6M14 8C14 11.3137 11.3137 14 8 14C4.68629 14 2 11.3137 2 8C2 4.68629 4.68629 2 8 2C11.3137 2 14 4.68629 14 8Z"
                            stroke="#4A90E2"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-body-sm-regular text-text-tertiary mb-2">
                        Competition level
                      </h3>
                      <p className="text-body-md-semibold text-text-primary">
                        {credential.rank}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Recipient */}
                <div className="rounded-2xl border border-border-border-secondary bg-white p-6">
                  <h3 className="text-body-sm-regular text-text-tertiary mb-2">
                    Recipient
                  </h3>
                  <p className="text-body-md-semibold text-text-primary">
                    {credential.recipientName}
                  </p>
                </div>

                {/* Credential Code */}
                <div className="rounded-2xl border border-border-border-secondary bg-white p-6">
                  <h3 className="text-body-sm-regular text-text-tertiary mb-2">
                    Credential Code
                  </h3>
                  <p className="text-body-md-semibold text-text-primary font-mono">
                    {credential.credentialCode}
                  </p>
                </div>

                {/* Key Learning */}
                <div className="rounded-2xl border border-border-border-secondary bg-white p-6">
                  <h3 className="text-body-md-semibold text-text-primary mb-3">
                    Key Learning
                  </h3>
                  <p className="text-body-md-regular text-text-secondary">
                    {credential.keyLearning}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-background-bg-primary-solid px-6 py-3 text-body-md-semibold text-text-white transition-colors hover:bg-background-bg-primary-solid-hover">
                    <Download size={18} />
                    Download
                  </button>
                  <button className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-border-border-secondary bg-white px-6 py-3 text-body-md-semibold text-text-secondary transition-colors hover:bg-background-bg-active">
                    <Share2 size={18} />
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
