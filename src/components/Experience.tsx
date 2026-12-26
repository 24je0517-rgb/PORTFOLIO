import React, { useState, useEffect, useRef } from "react";
import { SectionHeader } from "./SectionHeader";
import { Divider } from "./Divider";
import { portfolioData, ExperienceItem, ExperienceMilestone } from "../data/portfolioData";
import {
  Briefcase,
  Calendar,
  Globe,
  CheckCircle2,
  Compass,
  Video,
  Layers,
  Target,
  Flag,
  Rocket,
  Sparkles,
  BookOpen
} from "lucide-react";

const getMilestoneVisuals = (phase: ExperienceMilestone["phase"]) => {
  switch (phase) {
    case "start":
      return {
        icon: <Flag size={13} className="text-white" />,
        dotBg: "bg-[#A97F50]",
        ringColor: "bg-[#A97F50]",
        glow: "0 0 0 6px rgba(169, 127, 80, 0.14), 0 0 22px rgba(169, 127, 80, 0.45)",
        dateBadge: "bg-[#F0E4D4] text-[#8A6035] border-[#A97F50]/30",
        hoverTitle: "group-hover:text-[#8A6035]",
        accentBorder: "group-hover:border-[#A97F50]/50",
        phaseLabel: "MILESTONE 01"
      };
    case "strategy":
      return {
        icon: <Compass size={13} className="text-white" />,
        dotBg: "bg-[#2F2A8F]",
        ringColor: "bg-[#2F2A8F]",
        glow: "0 0 0 6px rgba(47, 42, 143, 0.12), 0 0 22px rgba(47, 42, 143, 0.4)",
        dateBadge: "bg-[#EBEAFD] text-[#2F2A8F] border-[#2F2A8F]/20",
        hoverTitle: "group-hover:text-[#2F2A8F]",
        accentBorder: "group-hover:border-[#2F2A8F]/40",
        phaseLabel: "MILESTONE 02"
      };
    case "implementation":
      return {
        icon: <Rocket size={13} className="text-white" />,
        dotBg: "bg-[#8A6035]",
        ringColor: "bg-[#A97F50]",
        glow: "0 0 0 6px rgba(138, 96, 53, 0.14), 0 0 22px rgba(138, 96, 53, 0.42)",
        dateBadge: "bg-[#F0E4D4] text-[#8A6035] border-[#A97F50]/30",
        hoverTitle: "group-hover:text-[#8A6035]",
        accentBorder: "group-hover:border-[#A97F50]/50",
        phaseLabel: "MILESTONE 03"
      };
    case "complete":
      return {
        icon: <CheckCircle2 size={14} className="text-white" />,
        dotBg: "bg-emerald-700",
        ringColor: "bg-emerald-600",
        glow: "0 0 0 6px rgba(4, 120, 87, 0.14), 0 0 24px rgba(4, 120, 87, 0.45)",
        dateBadge: "bg-emerald-50 text-emerald-800 border-emerald-200",
        hoverTitle: "group-hover:text-emerald-800",
        accentBorder: "group-hover:border-emerald-300",
        phaseLabel: "MILESTONE 04"
      };
  }
};

const getResponsibilityIcon = (index: number) => {
  if (index === 0) return <Target size={15} className="text-[#8A6035] flex-shrink-0 mt-0.5" />;
  if (index === 1) return <Layers size={15} className="text-[#2F2A8F] flex-shrink-0 mt-0.5" />;
  return <Video size={15} className="text-[#A97F50] flex-shrink-0 mt-0.5" />;
};

interface RevealMilestoneProps {
  milestone: ExperienceMilestone;
  index: number;
}

const RevealMilestone: React.FC<RevealMilestoneProps> = ({ milestone, index }) => {
  const [visible, setVisible] = useState(false);
  const itemRef = useRef<HTMLDivElement>(null);
  const isLeft = index % 2 === 0;
  const visuals = getMilestoneVisuals(milestone.phase);

  useEffect(() => {
    const el = itemRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={itemRef}
      style={{ transitionDelay: `${index * 90}ms` }}
      className={`group relative grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-14 items-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      {/* Glowing Milestone Node on the Vertical Connecting Line */}
      <div
        className="absolute left-5 md:left-1/2 top-6 md:top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center"
        aria-hidden="true"
      >
        {/* Ambient pulse ring */}
        <span
          className={`absolute w-8 h-8 rounded-full ${visuals.ringColor} ${
            visible ? "timeline-pulse-ring" : "opacity-0"
          }`}
        />
        {/* Core glowing dot */}
        <div
          className={`relative w-8 h-8 rounded-full ${visuals.dotBg} border-[3px] border-[#FFFFFF] flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}
          style={{
            boxShadow: visible ? visuals.glow : "0 0 0 4px rgba(230, 223, 211, 0.7)"
          }}
        >
          {visuals.icon}
        </div>
      </div>

      {/* Desktop Date Label Column (opposite side of card) */}
      <div
        className={`hidden md:flex flex-col ${
          isLeft
            ? "md:order-2 items-start text-left pl-4"
            : "md:order-1 items-end text-right pr-4"
        }`}
      >
        <div className="flex items-center gap-3">
          {!isLeft && (
            <span
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-mono font-semibold tracking-wide shadow-xs ${visuals.dateBadge}`}
            >
              <Calendar size={12} />
              <span>{milestone.date}</span>
            </span>
          )}
          <div className="hidden lg:block w-10 h-px bg-gradient-to-r from-[#D8CEBF] to-[#A97F50]/60" />
          {isLeft && (
            <span
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-mono font-semibold tracking-wide shadow-xs ${visuals.dateBadge}`}
            >
              <Calendar size={12} />
              <span>{milestone.date}</span>
            </span>
          )}
        </div>
        <span className="mt-2 text-[10px] font-mono tracking-[0.2em] text-[#8C7B6A] uppercase">
          {visuals.phaseLabel}
        </span>
      </div>

      {/* Milestone Content Card */}
      <div
        className={`pl-14 md:pl-0 ${
          isLeft ? "md:order-1 md:pr-4" : "md:order-2 md:pl-4"
        }`}
      >
        <div
          className={`relative rounded-2xl border border-[#E6DFD3] bg-[#FFFFFF] p-5 sm:p-6 transition-all duration-300 shadow-[0_4px_20px_rgba(43,33,24,0.05)] group-hover:shadow-[0_12px_32px_rgba(43,33,24,0.1)] group-hover:-translate-y-1 ${visuals.accentBorder}`}
        >
          {/* Subtle top gradient sheen on hover */}
          <div className="absolute inset-x-0 top-0 h-[2px] rounded-t-2xl bg-gradient-to-r from-transparent via-[#A97F50]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Mobile Date Pill */}
          <div className="flex md:hidden flex-wrap items-center justify-between gap-x-2 gap-y-1.5 mb-3">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10.5px] font-mono font-semibold whitespace-nowrap ${visuals.dateBadge}`}
            >
              <Calendar size={11} className="flex-shrink-0" />
              <span>{milestone.date}</span>
            </span>
            <span className="text-[9.5px] font-mono tracking-widest text-[#8C7B6A] uppercase whitespace-nowrap">
              {visuals.phaseLabel}
            </span>
          </div>

          <h4
            className={`text-base sm:text-lg font-bold tracking-tight text-[#2B2118] transition-colors ${visuals.hoverTitle}`}
          >
            {milestone.title}
          </h4>

          <p className="mt-1.5 text-xs sm:text-sm text-[#6B5B4B] leading-relaxed">
            {milestone.description}
          </p>
        </div>
      </div>
    </div>
  );
};

interface ExperienceEntryProps {
  item: ExperienceItem;
}

const ExperienceEntry: React.FC<ExperienceEntryProps> = ({ item }) => {
  const [headerVisible, setHeaderVisible] = useState(false);
  const [lineProgress, setLineProgress] = useState(0);
  const headerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHeaderVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let rafId: number | null = null;

    const updateProgress = () => {
      const container = timelineRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const windowHeight = window.innerHeight || document.documentElement.clientHeight;
      const start = windowHeight * 0.78;
      const end = windowHeight * 0.25;
      const totalDistance = rect.height + (start - end);
      const currentProgress = start - rect.top;
      const clamped = Math.max(0, Math.min(1, currentProgress / Math.max(totalDistance, 1)));
      setLineProgress(clamped * 100);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        updateProgress();
        rafId = null;
      });
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const milestones = item.milestones || [];

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Role Header & Internship Overview Anchor */}
      <div
        ref={headerRef}
        className={`relative rounded-3xl border border-[#E6DFD3] bg-[#FFFFFF] overflow-hidden shadow-[0_8px_32px_rgba(43,33,24,0.06)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
          headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        {/* Top Accent Gradient Hairline */}
        <div className="h-[3px] w-full bg-gradient-to-r from-[#A97F50] via-[#8A6035] to-[#2F2A8F]" />

        {/* Subtle Inner Ambient Glow */}
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#A97F50]/8 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-[#2F2A8F]/5 blur-3xl pointer-events-none" />

        <div className="relative z-10 p-6 sm:p-8 lg:p-10 space-y-8">
          {/* Top Identity Row */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-7 border-b border-[#E6DFD3]">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
              {/* Text-based Company Monogram / Enrichmentors Branding */}
              <div
                className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl p-[1.5px] bg-gradient-to-br from-[#A97F50] via-[#D8CEBF] to-[#2F2A8F] flex-shrink-0 shadow-sm"
                aria-hidden="true"
              >
                <div className="w-full h-full rounded-[14.5px] bg-[#FBF8F3] flex flex-col items-center justify-center">
                  <span className="text-xl sm:text-2xl font-black tracking-tighter head-grad leading-none">
                    E
                  </span>
                  <span className="text-[7px] font-mono font-bold tracking-[0.22em] text-[#8C7B6A] mt-0.5 uppercase">
                    PM
                  </span>
                </div>
              </div>

              <div className="space-y-1.5">
                {/* Status + Remote Pills */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F0E4D4] border border-[#A97F50]/30 text-[11px] font-mono font-semibold tracking-wider text-[#8A6035] uppercase">
                    <Briefcase size={11} className="text-[#A97F50]" />
                    <span>{item.company}</span>
                  </span>

                  {item.workMode && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FBF8F3] border border-[#E6DFD3] text-[11px] font-mono font-medium tracking-wider text-[#6B5B4B] uppercase">
                      <Globe size={11} className="text-[#2F2A8F]" />
                      <span>{item.workMode}</span>
                    </span>
                  )}

                  {item.status && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-mono font-semibold tracking-wider text-emerald-800 uppercase">
                      <CheckCircle2 size={11} className="text-emerald-700" />
                      <span>{item.status}</span>
                    </span>
                  )}
                </div>

                {/* Role Title */}
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#2B2118] leading-tight">
                  {item.position}
                </h3>

                {/* Clear Start & End Dates */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#6B5B4B] pt-0.5">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={13} className="text-[#A97F50]" />
                    <span className="text-[#8C7B6A] text-[10.5px] uppercase">Start:</span>
                    <span className="font-semibold text-[#2B2118]">{item.startDate || item.duration}</span>
                  </span>
                  {item.endDate && (
                    <>
                      <span className="text-[#D8CEBF] hidden sm:inline">•</span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="text-[#8C7B6A] text-[10.5px] uppercase">End:</span>
                        <span className="font-semibold text-[#2B2118]">{item.endDate}</span>
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Prominent Duration Callout Block */}
            {item.durationLabel && (
              <div className="self-start lg:self-center flex-shrink-0 rounded-2xl border border-[#A97F50]/30 bg-gradient-to-br from-[#FBF8F3] to-[#F0E4D4]/70 px-5 sm:px-6 py-3.5 sm:py-4 text-left lg:text-right shadow-sm min-w-[168px]">
                <span className="block text-[10px] font-mono tracking-[0.2em] text-[#8C7B6A] uppercase font-medium">
                  DURATION
                </span>
                <span className="block mt-1 text-2xl sm:text-[1.75rem] font-black font-mono tracking-tight head-grad leading-none">
                  {item.durationLabel}
                </span>
                <span className="block mt-1.5 text-[10.5px] font-mono text-[#6B5B4B]">
                  {item.status === "Completed" ? "Completed Tenure" : "Active Tenure"}
                </span>
              </div>
            )}
          </div>

          {/* Project Focus & Key Responsibilities Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            {/* Project Focus */}
            {item.project && (
              <div className="lg:col-span-6 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-widest text-[#8A6035] uppercase">
                    <BookOpen size={14} className="text-[#A97F50]" />
                    <span>PROJECT</span>
                  </div>
                  {item.project.platform && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#EBEAFD] border border-[#2F2A8F]/15 text-[10px] font-mono font-semibold tracking-wider text-[#2F2A8F] uppercase">
                      {item.project.platform}
                    </span>
                  )}
                </div>

                <div className="relative rounded-2xl bg-[#FBF8F3] border border-[#E6DFD3] p-5 space-y-2.5 overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#A97F50] to-[#2F2A8F]" />
                  <p className="text-xs sm:text-sm text-[#6B5B4B] leading-relaxed pl-2">
                    {item.project.summary}
                  </p>
                  <p className="text-sm sm:text-base font-bold text-[#2B2118] leading-snug pl-2">
                    &ldquo;{item.project.highlightTitle}&rdquo;
                  </p>
                </div>
              </div>
            )}

            {/* Key Responsibilities */}
            {item.responsibilities && item.responsibilities.length > 0 && (
              <div className={`${item.project ? "lg:col-span-6" : "lg:col-span-12"} space-y-3`}>
                <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-widest text-[#8A6035] uppercase">
                  <Sparkles size={14} className="text-[#A97F50]" />
                  <span>KEY RESPONSIBILITIES</span>
                </div>

                <ul className="space-y-2.5">
                  {item.responsibilities.map((resp, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 p-3 sm:p-3.5 rounded-xl border border-[#E6DFD3] bg-[#FBF8F3]/70 hover:bg-[#FFFFFF] hover:border-[#A97F50]/40 transition-all duration-200 text-xs sm:text-sm text-[#2B2118] leading-relaxed"
                    >
                      {getResponsibilityIcon(idx)}
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Vertical Career Journey Timeline */}
      {milestones.length > 0 && (
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-widest text-[#8A6035] uppercase">
              <Compass size={14} className="text-[#A97F50]" />
              <span>CAREER JOURNEY TIMELINE</span>
            </div>
            <span className="text-[11px] font-mono text-[#8C7B6A] tracking-wider uppercase">
              {item.company} · {item.duration}
            </span>
          </div>

          <div ref={timelineRef} className="relative pt-2 pb-1">
            {/* Static Background Spine (terminates cleanly at the bottom badge) */}
            <div
              className="absolute top-0 bottom-5 left-5 md:left-1/2 -translate-x-1/2 w-[2px] bg-[#E6DFD3] rounded-full"
              aria-hidden="true"
            />

            {/* Animated Scroll-Driven Gradient Spine */}
            <div
              className="absolute top-0 left-5 md:left-1/2 -translate-x-1/2 w-[2.5px] rounded-full transition-[height] duration-150 ease-out max-h-[calc(100%-20px)]"
              style={{
                height: `${lineProgress}%`,
                background: "linear-gradient(180deg, #A97F50 0%, #8A6035 45%, #2F2A8F 82%, #047857 100%)",
                boxShadow: "0 0 12px rgba(169, 127, 80, 0.35)"
              }}
              aria-hidden="true"
            />

            {/* Timeline Nodes */}
            <div className="space-y-8 sm:space-y-10 md:space-y-12">
              {milestones.map((milestone, mIdx) => (
                <RevealMilestone key={mIdx} milestone={milestone} index={mIdx} />
              ))}
            </div>

            {/* Subtle Timeline End Cap */}
            <div className="relative z-20 mt-10 flex md:justify-center pl-0.5 md:pl-0">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-200 bg-emerald-50 text-[11px] font-mono font-semibold text-emerald-800 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-600" />
                <span>{item.durationLabel || "2 Months"} · {item.status || "Completed"}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const Experience: React.FC = () => {
  const { experience } = portfolioData;

  return (
    <section
      id="journey"
      className="relative py-16 sm:py-24 bg-[#FBF8F3] text-[#2B2118] overflow-x-clip"
    >
      <Divider className="mb-12 sm:mb-16" />

      {/* Ambient background glow accents matching site identity */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-24 right-0 w-[420px] h-[420px] rounded-full bg-[#A97F50]/8 blur-3xl" />
        <div className="absolute bottom-24 left-0 w-[420px] h-[420px] rounded-full bg-[#2F2A8F]/4 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader label="JOURNEY" title="EXPERIENCE" />

        <div className="space-y-16 sm:space-y-20">
          {experience.map((item) => (
            <ExperienceEntry key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};
