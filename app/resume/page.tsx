"use client";

import Link from "next/link";
import { siteConfig } from "@/config/site";

interface ResumeSection {
  title: string;
  items: {
    title: string;
    organization?: string;
    location?: string;
    date: string;
    description?: string;
    highlights?: string[];
  }[];
}

// Placeholder resume data - replace with CMS or actual data
const resumeSections: ResumeSection[] = [
  {
    title: "Experience",
    items: [
      {
        title: "Lead Performer",
        organization: "Production Company",
        location: "City, State",
        date: "2022 - Present",
        highlights: [
          "Lead role in multiple productions",
          "Collaborated with award-winning directors",
          "Received critical acclaim for performances",
        ],
      },
      {
        title: "Teaching Artist",
        organization: "Arts Institution",
        location: "City, State",
        date: "2020 - 2022",
        highlights: [
          "Developed curriculum for performance workshops",
          "Mentored emerging artists",
        ],
      },
    ],
  },
  {
    title: "Education",
    items: [
      {
        title: "MFA in Performance",
        organization: "University Name",
        date: "2018 - 2020",
      },
      {
        title: "BFA in Theatre",
        organization: "College Name",
        date: "2014 - 2018",
      },
    ],
  },
  {
    title: "Skills",
    items: [
      {
        title: "Performance",
        date: "",
        description: "Acting, Voice, Movement, Improvisation",
      },
      {
        title: "Music",
        date: "",
        description: "Piano, Guitar, Vocal Performance",
      },
      {
        title: "Languages",
        date: "",
        description: "English (Native), Spanish (Conversational)",
      },
    ],
  },
];

export default function ResumePage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          /* Hide non-essential elements */
          header,
          footer,
          nav,
          .no-print {
            display: none !important;
          }

          /* Reset background colors for print */
          body,
          main,
          section,
          article,
          div {
            background: white !important;
            color: black !important;
          }

          /* Ensure text is readable */
          h1,
          h2,
          h3,
          h4,
          h5,
          h6 {
            color: black !important;
          }

          p,
          li,
          span {
            color: #333 !important;
          }

          /* Remove shadows and borders */
          * {
            box-shadow: none !important;
            border-color: #ddd !important;
          }

          /* Optimize page breaks */
          section {
            page-break-inside: avoid;
          }

          /* Make links visible */
          a {
            color: #333 !important;
            text-decoration: none !important;
          }
        }
      `}</style>

      {/* Hero Section */}
      <section className="section-spacing border-b border-white/5 no-print">
        <div className="container-content">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              Resume
            </p>
            <h1 className="mb-6 font-serif text-white">{siteConfig.name}</h1>
            <p className="mb-8 text-xl text-zinc-300">{siteConfig.tagline}</p>

            {/* Action Buttons */}
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              {/* Print Button */}
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-medium text-black transition-all hover:opacity-90"
                style={{ backgroundColor: "var(--primary)" }}
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0 1 10.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0 .229 2.523a1.125 1.125 0 0 1-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0 0 21 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 0 0-1.913-.247M6.34 18H5.25A2.25 2.25 0 0 1 3 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 0 1 1.913-.247m10.5 0a48.536 48.536 0 0 0-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5Zm-3 0h.008v.008H15V10.5Z"
                  />
                </svg>
                Print Resume
              </button>

              {/* Download PDF */}
              {siteConfig.resumeUrl && (
                <a
                  href={siteConfig.resumeUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 font-medium text-white transition-all hover:border-white/40 hover:bg-white/10"
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
                    />
                  </svg>
                  Download PDF
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Resume Content */}
      <section className="section-spacing">
        <div className="container-content">
          <div className="mx-auto max-w-3xl">
            {/* Print Header - Only visible when printing */}
            <div className="mb-8 hidden print:block">
              <h1 className="text-3xl font-bold">{siteConfig.name}</h1>
              <p className="mt-1 text-lg">{siteConfig.tagline}</p>
              <p className="mt-2 text-sm">
                {siteConfig.links.email} | {siteConfig.url}
              </p>
            </div>

            {resumeSections.map((section) => (
              <div key={section.title} className="mb-12">
                <h2 className="mb-6 border-b border-white/10 pb-2 font-serif text-2xl text-white print:border-gray-300">
                  {section.title}
                </h2>

                <div className="space-y-6">
                  {section.items.map((item, index) => (
                    <article key={index} className="group">
                      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-start">
                        <div>
                          <h3 className="font-semibold text-white">
                            {item.title}
                          </h3>
                          {item.organization && (
                            <p className="text-[var(--primary)] print:text-gray-600">
                              {item.organization}
                              {item.location && (
                                <span className="text-zinc-500">
                                  {" "}
                                  | {item.location}
                                </span>
                              )}
                            </p>
                          )}
                        </div>
                        {item.date && (
                          <span className="whitespace-nowrap text-sm text-zinc-500">
                            {item.date}
                          </span>
                        )}
                      </div>

                      {item.description && (
                        <p className="mt-2 text-zinc-400 print:text-gray-600">
                          {item.description}
                        </p>
                      )}

                      {item.highlights && item.highlights.length > 0 && (
                        <ul className="mt-2 space-y-1">
                          {item.highlights.map((highlight, hIndex) => (
                            <li
                              key={hIndex}
                              className="flex items-start gap-2 text-sm text-zinc-400 print:text-gray-600"
                            >
                              <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-[var(--primary)] print:bg-gray-400" />
                              {highlight}
                            </li>
                          ))}
                        </ul>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-spacing border-t border-white/5 no-print">
        <div className="container-content">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 font-serif text-2xl text-white">
              Interested in working together?
            </h2>
            <p className="mb-8 text-zinc-400">
              Let&apos;s discuss how I can contribute to your next project.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={`mailto:${siteConfig.links.email}`}
                className="btn-primary"
              >
                Get in Touch
              </a>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-6 py-3 text-sm font-medium text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
              >
                View Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
