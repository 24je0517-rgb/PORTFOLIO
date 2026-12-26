import React from "react";
import { Divider } from "./Divider";
import { portfolioData } from "../data/portfolioData";
import { FileText, ExternalLink } from "lucide-react";

export const Experience: React.FC = () => {
  const { experience } = portfolioData;

  return (
    <section
      id="experience"
      className="py-16 sm:py-24 bg-[#F7F4EF] text-[#2B2118]"
    >
      <Divider className="mb-12 sm:mb-16" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Minimal Section Header */}
        <div className="mb-10 sm:mb-12 space-y-2">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#2B2118]">
            Experience
          </h2>
          <p className="text-sm sm:text-base text-[#6B5B4B] leading-relaxed">
            Where I&apos;ve applied my skills and turned ideas into action.
          </p>
        </div>

        {/* Single-Column Minimal Experience Entries */}
        <div className="space-y-6">
          {experience.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-[#E6DFD3] bg-[#FFFFFF] p-6 sm:p-8 lg:p-10 shadow-[0_2px_12px_rgba(43,33,24,0.04)] hover:border-[#D8CEBF] hover:shadow-[0_6px_24px_rgba(43,33,24,0.06)] transition-all duration-200"
            >
              {/* Top Row: Company + Role & Dates / Status */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[#E6DFD3]">
                <div className="flex items-start gap-4">
                  {/* Subtle Text-Based Company Placeholder */}
                  <div
                    className="w-11 h-11 rounded-xl bg-[#FBF8F3] border border-[#E6DFD3] flex items-center justify-center flex-shrink-0"
                    aria-hidden="true"
                  >
                    <span className="text-base font-bold text-[#2B2118] tracking-tight">
                      {item.company.charAt(0)}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#2B2118] leading-snug">
                      {item.company}
                    </h3>
                    <p className="text-sm sm:text-base font-medium text-[#8A6035] mt-0.5">
                      {item.position}
                    </p>
                  </div>
                </div>

                {/* Dates, Duration, Work Mode & Status */}
                <div className="sm:text-right space-y-2 sm:flex-shrink-0">
                  <div className="space-y-0.5">
                    {item.dateRange && (
                      <p className="text-xs font-mono text-[#6B5B4B]">
                        {item.dateRange}
                      </p>
                    )}
                    <p className="text-xs font-mono font-medium text-[#8C7B6A]">
                      {item.duration}
                    </p>
                  </div>

                  <div className="flex flex-wrap sm:justify-end items-center gap-2">
                    {item.workMode && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#FBF8F3] border border-[#E6DFD3] text-[11px] font-mono text-[#6B5B4B]">
                        {item.workMode}
                      </span>
                    )}
                    {item.status && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-mono font-medium text-emerald-800">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                        {item.status}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Body: Project Description & Key Responsibilities */}
              <div className="pt-6 space-y-6">
                {item.projectDescription && (
                  <p className="text-sm sm:text-[15px] text-[#2B2118] leading-relaxed">
                    {item.projectDescription}
                  </p>
                )}

                {item.responsibilities && item.responsibilities.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono font-semibold tracking-wider text-[#8C7B6A] uppercase">
                      Key Responsibilities
                    </h4>
                    <ul className="space-y-2.5">
                      {item.responsibilities.map((resp, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-sm text-[#6B5B4B] leading-relaxed"
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[#A97F50] flex-shrink-0 mt-[9px]"
                            aria-hidden="true"
                          />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Bottom Action: View Offer Letter */}
              {item.offerLetterUrl && (
                <div className="pt-6 mt-6 border-t border-[#E6DFD3]">
                  <a
                    href={item.offerLetterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#A97F50] bg-[#FFFFFF] text-[#8A6035] hover:bg-[#A97F50] hover:text-white text-xs font-mono font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#A97F50]/40"
                  >
                    <FileText size={14} className="flex-shrink-0" />
                    <span>View Offer Letter</span>
                    <ExternalLink size={12} className="opacity-80 flex-shrink-0" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
