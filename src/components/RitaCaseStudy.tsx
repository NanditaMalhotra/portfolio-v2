"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Home,
  Map,
  Briefcase,
  Ticket,
  Network,
  Bell,
  User,
  Info,
  LogOut,
  Menu as MenuIcon,
  MoreHorizontal,
  Monitor,
  Smartphone,
  X,
  Check,
} from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import ExpandableImage from "./ExpandableImage";
import MagnifierImage from "./MagnifierImage";
import { projects } from "@/lib/projects";
import { header, sections, takeaways } from "@/lib/ritaContent";

// ─── Shared helpers ────────────────────────────────────────────────────────

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] tracking-[0.2em] uppercase text-stone mb-3 font-sans">
      {children}
    </p>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-sans font-medium text-3xl md:text-[36px] text-ink leading-tight mb-5">
      {children}
    </h2>
  );
}

function Body({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`text-base text-stone leading-relaxed ${className ?? ""}`}>
      {children}
    </p>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] tracking-[0.15em] uppercase text-stone/50 mb-1">{label}</p>
      <p className="text-ink text-sm">{value}</p>
    </div>
  );
}

// ─── Nav priority groups ───────────────────────────────────────────────────

const navItemIcon: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>> = {
  Home,
  "Growth Journey": Map,
  Careers: Briefcase,
  Events: Ticket,
  Resources: Network,
  Notifications: Bell,
  Account: User,
  "About Rita": Info,
  "Log out": LogOut,
  Journey: Map,
  Menu: MenuIcon,
  More: MoreHorizontal,
};

function PriorityGroups({
  groups,
}: {
  groups: { label: string; sub: string; items: string[] }[];
}) {
  const colorFor: Record<string, string> = {
    Primary: "#4ADE80",
    Secondary: "#E056C4",
    Utility: "#2DD4BF",
  };
  return (
    <div
      className="relative my-8"
      style={{ width: "100vw", left: "50%", transform: "translateX(-50%)" }}
    >
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {groups.map((g) => {
            const color = colorFor[g.label];
            return (
              <div key={g.label} className="rounded-2xl bg-[#0A0A0A] p-4">
                <p
                  className="text-[11px] tracking-[0.15em] uppercase font-sans font-bold mb-1"
                  style={{ color }}
                >
                  {g.label}
                </p>
                <p className="text-xs text-white/50 font-sans mb-2.5">{g.sub}</p>
                <div className="h-px mb-3" style={{ backgroundColor: color }} />
                <ul className="flex flex-col gap-2">
                  {g.items.map((item) => {
                    const Icon = navItemIcon[item];
                    return (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 rounded-lg border px-3 py-2 text-white whitespace-nowrap"
                        style={{ borderColor: color, backgroundColor: `${color}1A` }}
                      >
                        {Icon && <Icon size={15} strokeWidth={1.5} className="shrink-0" />}
                        <span className="text-sm text-white font-sans font-medium">{item}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── Nav version comparison ─────────────────────────────────────────────────

function VersionList({
  versions,
}: {
  versions: { v: string; label: string; chosen: boolean }[];
}) {
  return (
    <div
      className="relative my-8"
      style={{ width: "100vw", left: "50%", transform: "translateX(-50%)" }}
    >
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {versions.map((ver) => (
            <div key={ver.v} className="flex flex-col">
              <ExpandableImage
                src={`/case-studies/rita-mobile/nav-${ver.v.toLowerCase()}.png`}
                alt={`Navigation exploration ${ver.v}: ${ver.label}`}
                containerClassName=""
              />
              <p
                className={`font-sans text-xs font-semibold tracking-[0.1em] mt-2.5 ${
                  ver.chosen ? "text-accent" : "text-stone"
                }`}
              >
                {ver.v}
                {ver.chosen ? " · Chosen" : ""}
              </p>
              <p className="text-xs text-stone mt-1 leading-snug">{ver.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Design rationale table ─────────────────────────────────────────────────

interface RationaleRow {
  v: string;
  label: string;
  layout: string;
  strengths: string[];
  weaknesses: string[];
  chosen: boolean;
}

// ─── Desktop to mobile comparison ───────────────────────────────────────────

interface DesktopMobilePin {
  n: number;
  desktopPos: { top: number; left: number };
  mobilePos?: { top: number; left: number };
  extraPos?: { top: number; left: number };
  from: string;
  to: string;
}

interface DesktopMobileRow {
  label: string;
  heading?: string;
  body?: string;
  desktopSrc: string;
  desktopAlt: string;
  desktopCaption: string;
  mobileLabel?: string;
  mobileSrc: string;
  mobileAlt: string;
  mobileCaption: string;
  mobileIsPhone?: boolean;
  mobileWidth?: number;
  mobileRoundedClass?: string;
  extraLabel?: string;
  extraSrc?: string;
  extraAlt?: string;
  extraCaption?: string;
  extraIsPhone?: boolean;
  extraWidth?: number;
  pins?: DesktopMobilePin[];
  carriedOver?: string[];
}

function PanelLabel({ icon: Icon, children }: { icon: typeof Monitor; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-1.5 text-xs tracking-[0.1em] uppercase text-white/85 font-sans font-semibold mb-3">
      <Icon size={13} strokeWidth={2} className="text-white/60" />
      {children}
    </p>
  );
}

function PinMarker({ n, top, left }: { n: number; top: number; left: number }) {
  return (
    <div
      className="absolute z-10 flex items-center justify-center w-5 h-5 md:w-7 md:h-7 rounded-full bg-[#39F24A] text-[11px] md:text-sm font-bold font-sans text-black shadow-[0_0_0_2.5px_rgba(0,0,0,0.6)] md:shadow-[0_0_0_3px_rgba(0,0,0,0.6)] -translate-x-1/2 -translate-y-1/2"
      style={{ top: `${top}%`, left: `${left}%` }}
    >
      {n}
    </div>
  );
}

function ImageLightbox({
  src,
  alt,
  open,
  onClose,
}: {
  src: string;
  alt: string;
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
      onClick={onClose}
    >
      <button
        className="absolute top-5 right-5 text-white/60 hover:text-white transition-colors"
        onClick={onClose}
      >
        <X size={22} strokeWidth={1.5} />
      </button>
      <img
        src={src}
        alt={alt}
        className="w-[92vw] h-[92vh] max-w-full max-h-full object-contain rounded-xl bg-white p-6"
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
}

function MobilePanel({
  src,
  alt,
  isPhone,
  pins,
  width = 220,
  roundedClass = "",
}: {
  src: string;
  alt: string;
  isPhone?: boolean;
  pins: { n: number; top: number; left: number }[];
  width?: number;
  roundedClass?: string;
}) {
  const [open, setOpen] = useState(false);

  if (isPhone) {
    return (
      <div
        className="relative mx-auto md:mx-0"
        style={{ width, height: Math.round(width * (19.5 / 9)) }}
      >
        <div
          className="absolute inset-0 overflow-hidden rounded-[2rem] cursor-zoom-in"
          onClick={() => setOpen(true)}
        >
          <img src={src} alt={alt} className="absolute inset-0 w-full h-full object-cover object-top" />
        </div>
        {pins.map((p) => (
          <PinMarker key={p.n} {...p} />
        ))}
        <ImageLightbox src={src} alt={alt} open={open} onClose={() => setOpen(false)} />
      </div>
    );
  }
  return (
    <div className="relative mx-auto md:mx-0" style={{ maxWidth: width }}>
      <img
        src={src}
        alt={alt}
        className={`w-full h-auto cursor-zoom-in ${roundedClass}`}
        onClick={() => setOpen(true)}
      />
      {pins.map((p) => (
        <PinMarker key={p.n} {...p} />
      ))}
      <ImageLightbox src={src} alt={alt} open={open} onClose={() => setOpen(false)} />
    </div>
  );
}

function DesktopToMobile({ rows }: { rows: DesktopMobileRow[] }) {
  return (
    <div
      className="relative my-8"
      style={{ width: "100vw", left: "50%", transform: "translateX(-50%)" }}
    >
      <div className="flex flex-col gap-20">
        {rows.map((row) => {
          const mobilePins = (row.pins ?? [])
            .filter((p) => p.mobilePos)
            .map((p) => ({ n: p.n, ...p.mobilePos! }));
          const extraPins = (row.pins ?? [])
            .filter((p) => p.extraPos)
            .map((p) => ({ n: p.n, ...p.extraPos! }));
          return (
            <div key={row.label}>
              <div className="max-w-3xl mx-auto px-6 md:px-10">
                <Kicker>{row.label}</Kicker>
                {row.heading && <SectionHeading>{row.heading}</SectionHeading>}
                {row.body && <Body>{row.body}</Body>}
              </div>
              <div className="max-w-6xl mx-auto px-6 md:px-10 mt-8">
                <div className="flex flex-col md:flex-row md:items-start gap-8 md:gap-0">
                  <div className="md:flex-[1.6] min-w-0 w-full md:pr-20">
                    <PanelLabel icon={Monitor}>Desktop</PanelLabel>
                    <div className="relative">
                      <MagnifierImage
                        src={row.desktopSrc}
                        alt={row.desktopAlt}
                        containerClassName="rounded-xl border border-border overflow-hidden"
                      />
                      {row.pins?.map((pin) => (
                        <PinMarker
                          key={pin.n}
                          n={pin.n}
                          top={pin.desktopPos.top}
                          left={pin.desktopPos.left}
                        />
                      ))}
                      <div className="hidden md:flex absolute top-1/2 -right-10 translate-x-1/2 -translate-y-1/2 items-center justify-center z-20">
                        <ArrowRight size={28} strokeWidth={2.5} className="text-black" />
                      </div>
                    </div>
                    <p className="text-sm text-stone mt-8 leading-snug">{row.desktopCaption}</p>
                    {((row.pins && row.pins.length > 0) || (row.carriedOver && row.carriedOver.length > 0)) && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 mt-6">
                        {row.pins && row.pins.length > 0 && (
                          <div>
                            <p className="text-[10px] tracking-[0.15em] uppercase text-[#15803D] mb-3 font-sans font-semibold">
                              Changed
                            </p>
                            <div className="flex flex-col gap-2">
                              {row.pins.map((pin) => (
                                <div key={pin.n} className="flex items-center gap-2.5 text-sm text-stone">
                                  <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#39F24A] text-[11px] font-bold font-sans text-black shrink-0">
                                    {pin.n}
                                  </span>
                                  <span>
                                    {pin.from} <span className="text-stone/50">&rarr;</span> {pin.to}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                        {row.carriedOver && row.carriedOver.length > 0 && (
                          <div>
                            <p className="text-[10px] tracking-[0.15em] uppercase text-[#0F766E] mb-3 font-sans font-semibold">
                              Carried Over
                            </p>
                            <div className="flex flex-col gap-2">
                              {row.carriedOver.map((c) => (
                                <div key={c} className="flex items-center gap-2.5 text-sm text-stone">
                                  <Check size={16} strokeWidth={2.5} className="text-[#0F766E] shrink-0" />
                                  <span>{c}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="flex md:hidden items-center justify-center py-2">
                    <ArrowRight size={28} strokeWidth={2.5} className="text-black rotate-90" />
                  </div>
                  <div className="shrink-0 w-full flex flex-col gap-6" style={{ maxWidth: row.mobileWidth ?? 220 }}>
                    <div>
                      <PanelLabel icon={Smartphone}>{row.mobileLabel ?? "Mobile"}</PanelLabel>
                      <MobilePanel
                        src={row.mobileSrc}
                        alt={row.mobileAlt}
                        isPhone={row.mobileIsPhone}
                        pins={mobilePins}
                        width={row.mobileWidth ?? 220}
                        roundedClass={row.mobileRoundedClass}
                      />
                      <p className="text-sm text-stone mt-3 leading-snug">{row.mobileCaption}</p>
                    </div>
                    {row.extraSrc && (
                      <div>
                        <PanelLabel icon={Smartphone}>{row.extraLabel}</PanelLabel>
                        <MobilePanel
                          src={row.extraSrc}
                          alt={row.extraAlt ?? ""}
                          isPhone={row.extraIsPhone}
                          pins={extraPins}
                          width={row.extraWidth ?? 220}
                        />
                        <p className="text-sm text-stone mt-3 leading-snug">{row.extraCaption}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function RationaleTable({ rows }: { rows: RationaleRow[] }) {
  return (
    <div
      className="relative my-8"
      style={{ width: "100vw", left: "50%", transform: "translateX(-50%)" }}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Desktop: full table */}
        <div className="hidden md:block rounded-2xl bg-[#0A0A0A] overflow-hidden">
          <div className="grid grid-cols-[80px_1.3fr_1.1fr_1.1fr_100px] gap-4 px-5 py-3 text-[10px] tracking-[0.15em] uppercase text-white/40 font-sans border-b border-white/10">
            <span>Version</span>
            <span>Layout</span>
            <span>Strength</span>
            <span>Weakness</span>
            <span />
          </div>
          {rows.map((row, i) => (
            <div
              key={row.v}
              className={`grid grid-cols-[80px_1.3fr_1.1fr_1.1fr_100px] gap-4 px-5 py-4 items-start ${
                i < rows.length - 1 ? "border-b border-white/10" : ""
              } ${row.chosen ? "border border-accent rounded-xl m-1" : ""}`}
              style={row.chosen ? { backgroundColor: "rgba(74, 222, 128, 0.08)" } : undefined}
            >
              <div>
                <p
                  className="font-sans font-bold text-sm"
                  style={{ color: row.chosen ? "#4ADE80" : "white" }}
                >
                  {row.v}
                </p>
                <p className="font-sans font-semibold text-sm text-white mt-0.5">{row.label}</p>
              </div>
              <p className="text-sm text-white/60 font-sans leading-snug">{row.layout}</p>
              <div className="flex flex-col gap-1">
                {row.strengths.map((s) => (
                  <p key={s} className="text-sm font-sans leading-snug" style={{ color: "#4ADE80" }}>
                    + {s}
                  </p>
                ))}
              </div>
              <div className="flex flex-col gap-1">
                {row.weaknesses.map((w) => (
                  <p key={w} className="text-sm font-sans leading-snug" style={{ color: "#D97706" }}>
                    − {w}
                  </p>
                ))}
              </div>
              <div className="flex justify-end">
                <span
                  className="text-[10px] font-sans font-semibold tracking-[0.1em] uppercase rounded-full border px-2.5 py-1 whitespace-nowrap"
                  style={
                    row.chosen
                      ? { borderColor: "#4ADE80", color: "#4ADE80" }
                      : { borderColor: "rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.5)" }
                  }
                >
                  {row.chosen ? "Chosen" : "Not chosen"}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: stacked cards */}
        <div className="flex md:hidden flex-col gap-4">
          {rows.map((row) => (
            <div
              key={row.v}
              className="rounded-2xl bg-[#0A0A0A] p-4"
              style={
                row.chosen
                  ? { backgroundColor: "#0D1F14", border: "1px solid var(--color-accent)" }
                  : undefined
              }
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <p
                    className="font-sans font-bold text-sm"
                    style={{ color: row.chosen ? "#4ADE80" : "white" }}
                  >
                    {row.v}
                  </p>
                  <p className="font-sans font-semibold text-sm text-white mt-0.5">{row.label}</p>
                </div>
                <span
                  className="text-[10px] font-sans font-semibold tracking-[0.1em] uppercase rounded-full border px-2.5 py-1 whitespace-nowrap shrink-0"
                  style={
                    row.chosen
                      ? { borderColor: "#4ADE80", color: "#4ADE80" }
                      : { borderColor: "rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.5)" }
                  }
                >
                  {row.chosen ? "Chosen" : "Not chosen"}
                </span>
              </div>
              <p className="text-sm text-white/60 font-sans leading-snug mb-3">{row.layout}</p>
              <div className="flex flex-col gap-1 mb-2">
                {row.strengths.map((s) => (
                  <p key={s} className="text-sm font-sans leading-snug" style={{ color: "#4ADE80" }}>
                    + {s}
                  </p>
                ))}
              </div>
              <div className="flex flex-col gap-1">
                {row.weaknesses.map((w) => (
                  <p key={w} className="text-sm font-sans leading-snug" style={{ color: "#D97706" }}>
                    − {w}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Annotated mobile screen (shared) ────────────────────────────────────────

interface ScreenAnnotation {
  label: string;
  top: number;
  text: string;
}

function AnnotatedScreen({
  src,
  alt,
  annotations,
}: {
  src: string;
  alt: string;
  annotations: ScreenAnnotation[];
}) {
  const phoneWidth = 220;
  const deviceAspect = 19.5 / 9; // realistic phone height:width ratio
  const phoneHeight = Math.round(phoneWidth * deviceAspect);
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col md:flex-row gap-8 md:gap-12 my-8 items-start">
      <div
        className="relative shrink-0 mx-auto md:mx-0 overflow-hidden rounded-[2rem] cursor-zoom-in"
        style={{ width: phoneWidth, height: phoneHeight }}
        onClick={() => setOpen(true)}
      >
        <img
          src={src}
          alt={alt}
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
      </div>
      <ImageLightbox src={src} alt={alt} open={open} onClose={() => setOpen(false)} />
      <div className="relative flex-1 hidden md:block" style={{ height: phoneHeight }}>
        {annotations.map((a) => (
          <div
            key={a.label}
            className="absolute left-0 right-0 border-l-2 border-accent pl-4"
            style={{ top: `${a.top}%`, transform: "translateY(-50%)" }}
          >
            <p className="text-accent font-sans text-xs font-bold tracking-[0.1em] uppercase mb-1">
              {a.label}
            </p>
            <p className="text-sm text-stone leading-snug max-w-xs">{a.text}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-4 md:hidden">
        {annotations.map((a) => (
          <div key={a.label} className="border-l-2 border-accent pl-4">
            <p className="text-accent font-sans text-xs font-bold tracking-[0.1em] uppercase mb-1">
              {a.label}
            </p>
            <p className="text-sm text-stone leading-snug">{a.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const navAnnotations: ScreenAnnotation[] = [
  { label: "Top Bar", top: 6.5, text: "Notifications and Account stay visible without taking a tab slot." },
  {
    label: "More Menu",
    top: 72,
    text: "Secondary and utility nav in one predictable place: Events, Resources, About Rita, Log out.",
  },
  { label: "Tab Bar", top: 95, text: "Primary destinations, always one tap away." },
];

const calendarAnnotations: ScreenAnnotation[] = [
  {
    label: "Pathway Snapshot",
    top: 22,
    text: "A compact version of the Growth Journey roadmap that doubles as an entry point to it. Progress stays visible, one tap from daily work.",
  },
  {
    label: "Day View + Weekday Picker",
    top: 59,
    text: "Desktop's seven-day grid became a single-day view. The weekday picker jumps to any day in one tap, or users can swipe between days.",
  },
  {
    label: "Action Item Cards",
    top: 78,
    text: "Each card shows only what's needed to scan the day: title, time, and status. Tapping opens the item's actions on their own screen, keeping the day view uncluttered.",
  },
];

const journeyAnnotations: ScreenAnnotation[] = [
  {
    label: "Read More",
    top: 26,
    text: "The story behind your journey matters on day one, then it just gets in the way. Collapsing it keeps progress and pathways above the fold.",
  },
  {
    label: "Progress + Pace",
    top: 52,
    text: "Progress became a bar you can read at a glance. Desktop showed pace as a date, so you had to compare it to your target. Mobile just says it: on track, ahead, or behind.",
  },
  {
    label: "Full-Row Tap",
    top: 84,
    text: "Borrowed from Action Hub's badge list, but the whole row is the button: the standard mobile list pattern, an easier target one-handed, and obviously tappable.",
  },
];

// ─── Changed / carried over ─────────────────────────────────────────────────

// ─── Three cases grid ──────────────────────────────────────────────────────

function ThreeCaseGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-8">
      {sections.threeCase.cases.map((c) => (
        <div key={c.n} className="rounded-2xl border-2 border-[#8A948A]/50 p-6 bg-white flex flex-col">
          <span className="font-sans text-2xl font-semibold text-accent mb-3">{c.n}</span>
          <p className="font-sans font-semibold text-ink mb-2">{c.label}</p>
          <span className="self-start text-[9px] tracking-[0.08em] uppercase text-[#5B635B] bg-[#8A948A]/10 border border-[#8A948A]/30 px-2 py-0.5 rounded-full mb-4 font-sans">
            {c.title}
          </span>
          <p className="text-sm text-stone leading-relaxed mb-5 flex-1">{c.question}</p>
          <div className="pt-4 border-t border-accent/40 mt-auto">
            <p className="text-[10px] tracking-[0.15em] uppercase text-[#5B635B] mb-1 font-sans">
              Shows
            </p>
            <p className="text-sm text-ink font-sans font-medium min-h-[40px]">{c.shows}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Approach flow ──────────────────────────────────────────────────────────

function StepBox({
  n,
  label,
  detail,
  boxRef,
}: {
  n: string;
  label: string;
  detail: string;
  boxRef?: React.Ref<HTMLDivElement>;
}) {
  return (
    <div
      ref={boxRef}
      className="w-full md:flex-1 min-w-0 rounded-xl border-2 border-accent bg-accent/5 p-3"
    >
      <span className="font-sans text-xs tracking-[0.1em] text-accent font-bold">
        {n}
      </span>
      <p className="font-sans font-semibold text-sm text-ink mt-1.5 leading-snug">{label}</p>
      <p className="text-xs text-ink/70 mt-1.5 leading-snug">{detail}</p>
    </div>
  );
}

function StepArrow() {
  return (
    <div className="flex items-center justify-center text-stone/50 shrink-0 h-5 md:h-auto">
      <ArrowRight size={14} strokeWidth={1.5} className="rotate-90 md:rotate-0" />
    </div>
  );
}

function ApproachFlow() {
  const steps = sections.approach.steps;
  const rowRef = useRef<HTMLDivElement>(null);
  const step04Ref = useRef<HTMLDivElement>(null);
  const step05Ref = useRef<HTMLDivElement>(null);
  const [arc, setArc] = useState<{ left: number; width: number } | null>(null);

  useEffect(() => {
    const measure = () => {
      const row = rowRef.current;
      const b04 = step04Ref.current;
      const b05 = step05Ref.current;
      if (!row || !b04 || !b05) return;
      const rowRect = row.getBoundingClientRect();
      const r04 = b04.getBoundingClientRect();
      const r05 = b05.getBoundingClientRect();
      setArc({
        left: r04.left - rowRect.left,
        width: r05.right - r04.left,
      });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <div
      className="my-8 relative pb-0 md:pb-14"
      style={{ width: "100vw", left: "50%", transform: "translateX(-50%)" }}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div ref={rowRef} className="relative flex flex-col md:flex-row md:items-stretch gap-3 md:gap-1.5">
          <div className="w-full md:flex-1 min-w-0 rounded-xl border-2 border-dashed border-stone/40 p-3 flex flex-col justify-center">
            <p className="font-sans text-sm text-stone line-through decoration-stone/60">Discovery</p>
            <p className="text-xs text-stone mt-1.5 leading-snug">Skipped, already defined</p>
          </div>
          <StepArrow />

          {steps.flatMap((step, i) => [
            <StepBox
              key={step.n}
              n={step.n}
              label={step.label}
              detail={step.detail}
              boxRef={step.n === "04" ? step04Ref : step.n === "05" ? step05Ref : undefined}
            />,
            ...(i < steps.length - 1 ? [<StepArrow key={`${step.n}-arrow`} />] : []),
          ])}

          {arc && (
            <div
              className="hidden md:block absolute top-full pt-2 pointer-events-none"
              style={{ left: arc.left, width: arc.width }}
            >
              <svg width={arc.width} height={48} viewBox={`0 0 ${arc.width} 48`} aria-hidden>
                <path
                  d={`M ${arc.width - 20} 8 C ${arc.width - 20} 44 20 44 20 8`}
                  fill="none"
                  stroke="var(--color-accent)"
                  strokeWidth="2.2"
                  strokeDasharray="8 6"
                  strokeLinecap="round"
                />
                <polygon points="13,9 27,9 20,-1" fill="var(--color-accent)" />
              </svg>
              <p className="text-xs text-accent font-sans font-semibold text-center mt-1">
                Pushback sends it back to exploring
              </p>
            </div>
          )}

          <p className="md:hidden text-xs text-accent font-sans font-semibold text-center pt-1">
            ↺ Pushback (from Defend decisions) sends it back to exploring
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Reuse / Adapt / Extend ────────────────────────────────────────────────

function FrameworkGrid() {
  const colorFor: Record<string, string> = {
    Reuse: "#16A34A",
    Adapt: "#653FD4",
    Extend: "#D97706",
  };
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
      {sections.framework.columns.map((col) => (
        <div
          key={col.label}
          className="pt-4"
          style={{ borderTop: `3px solid ${colorFor[col.label]}` }}
        >
          <p className="font-sans font-semibold text-lg text-ink mb-1">{col.label}</p>
          <p className="text-sm text-stone italic">{col.question}</p>
        </div>
      ))}
    </div>
  );
}

// ─── Numbered list (Validate Next / Key Takeaways) ─────────────────────────

function NumberedList({
  items,
}: {
  items: { n: string; heading: string; body: string }[];
}) {
  return (
    <ol className="flex flex-col gap-7 mt-8">
      {items.map(({ n, heading, body }) => (
        <li key={n} className="flex gap-4">
          <span className="font-sans text-[11px] tracking-[0.1em] text-accent shrink-0 pt-1">
            {n}
          </span>
          <div>
            <p className="font-sans font-semibold text-ink mb-1.5">{heading}</p>
            <Body className="text-sm">{body}</Body>
          </div>
        </li>
      ))}
    </ol>
  );
}

// ─── Main component ────────────────────────────────────────────────────────

export default function RitaCaseStudy() {
  const published = projects.filter((p) => p.status === "published" && p.category !== "creative");
  const idx = published.findIndex((p) => p.slug === "rita-mobile");
  const next = published[(idx + 1) % published.length];

  return (
    <article className="pt-24 bg-white" style={{ "--color-accent": "#047857" } as React.CSSProperties}>

      {/* ── Back link ── */}
      <div className="max-w-5xl mx-auto px-6 md:px-10 pt-4 mb-10">
        <AnimatedSection>
          <Link
            href="/#work"
            className="inline-flex items-center gap-1.5 text-sm text-stone hover:text-ink transition-colors"
          >
            <ArrowLeft size={14} strokeWidth={1.5} />
            All Work
          </Link>
        </AnimatedSection>
      </div>

      {/* ── Title + meta ── */}
      <div className="max-w-5xl mx-auto px-6 md:px-10 mb-16">
        <AnimatedSection>
          <p className="text-[11px] tracking-[0.2em] uppercase text-stone mb-5 font-sans">
            {header.kicker}
          </p>
          <h1 className="font-sans font-semibold text-4xl md:text-5xl text-ink leading-tight mb-5">
            {header.title}
          </h1>
          <p className="text-lg text-stone leading-relaxed mb-10">
            {header.description}
          </p>
          <div className="border-t border-border mb-8" />
          <div className="grid grid-cols-2 md:flex md:gap-x-10 gap-y-5">
            <Meta label="Team" value={header.meta.team} />
            <Meta label="What I did" value={header.meta.whatIDid} />
            <Meta label="Skills" value={header.meta.skills} />
            <Meta label="Tools" value={header.meta.tools} />
          </div>
        </AnimatedSection>
      </div>

      {/* ── Cover hero ── */}
      <AnimatedSection>
        <ExpandableImage
          src="/case-studies/rita-mobile/rita-hero-strip.png"
          alt="Rita Mobile: final navigation, Action Hub, Growth Journey, and item-action screens"
          containerClassName="aspect-[3840/1280] bg-[#0A0B0A] overflow-hidden"
          imgClassName="h-full object-cover object-center"
        />
      </AnimatedSection>

      {/* ── Body copy ── */}
      <div className="max-w-3xl mx-auto px-6 md:px-10 py-16">

        {/* ── The Challenge ── */}
        <AnimatedSection>
          <Kicker>{sections.challenge.kicker}</Kicker>
          <SectionHeading>{sections.challenge.heading}</SectionHeading>
          {sections.challenge.body.map((p, i) => (
            <Body key={i} className={i > 0 ? "mt-4" : ""}>{p}</Body>
          ))}
          <div className="border-l-4 border-accent pl-6 py-2 mt-8">
            <p className="text-[10px] tracking-[0.2em] uppercase text-accent/70 font-sans mb-3">
              How might we
            </p>
            <p className="text-xl md:text-2xl font-sans font-medium text-ink leading-snug">
              {sections.challenge.howMightWe}
            </p>
          </div>
        </AnimatedSection>

        {/* ── Three cases (The Solution) ── */}
        <AnimatedSection className="mt-20">
          <Kicker>{sections.threeCase.kicker}</Kicker>
          <SectionHeading>{sections.threeCase.heading}</SectionHeading>
          <ThreeCaseGrid />
        </AnimatedSection>

        {/* ── Reuse / Adapt / Extend ── */}
        <AnimatedSection className="mt-20">
          <Kicker>{sections.framework.kicker}</Kicker>
          <SectionHeading>{sections.framework.heading}</SectionHeading>
          <Body>{sections.framework.body}</Body>
          <FrameworkGrid />
        </AnimatedSection>

        {/* ── Approach ── */}
        <AnimatedSection className="mt-20">
          <Kicker>{sections.approach.kicker}</Kicker>
          <SectionHeading>{sections.approach.heading}</SectionHeading>
          <Body>{sections.approach.body}</Body>
          <ApproachFlow />
        </AnimatedSection>

        {/* ═══ CASE 01: NAVIGATION ═══ */}
        <div className="mt-20 pt-16 border-t border-border">
          <AnimatedSection>
            <Kicker>{sections.navProblem.kicker}</Kicker>
            <SectionHeading>{sections.navProblem.heading}</SectionHeading>
            <Body className="mt-5">{sections.navProblem.body}</Body>
            <ExpandableImage
              src="/case-studies/rita-mobile/nav-desktop-sidebar.png"
              alt="Desktop sidebar showing nine navigation items"
              containerClassName="max-w-[220px] mx-auto mt-8"
            />
          </AnimatedSection>

          <AnimatedSection className="mt-20">
            <Kicker>{sections.navPriority.kicker}</Kicker>
            <SectionHeading>{sections.navPriority.heading}</SectionHeading>
            <Body>{sections.navPriority.body}</Body>
            <PriorityGroups groups={sections.navPriority.groups} />
          </AnimatedSection>

          <AnimatedSection className="mt-20">
            <Kicker>{sections.navExplore.kicker}</Kicker>
            <SectionHeading>{sections.navExplore.heading}</SectionHeading>
            <Body>{sections.navExplore.body}</Body>
            <VersionList versions={sections.navExplore.versions} />
          </AnimatedSection>

          <AnimatedSection className="mt-20">
            <Kicker>{sections.navRationale.kicker}</Kicker>
            <SectionHeading>{sections.navRationale.heading}</SectionHeading>
            <Body>{sections.navRationale.body}</Body>
            <RationaleTable rows={sections.navRationale.table} />
          </AnimatedSection>

          <AnimatedSection className="mt-20">
            <Kicker>{sections.navFinal.kicker}</Kicker>
            <SectionHeading>{sections.navFinal.heading}</SectionHeading>
            <Body>{sections.navFinal.body}</Body>
            <div
              className="relative mt-8"
              style={{ width: "100vw", left: "50%", transform: "translateX(-50%)" }}
            >
              <div className="max-w-4xl mx-auto px-6 md:px-10">
                <MagnifierImage
                  src="/case-studies/rita-mobile/nav-mapping-diagram-v2.png"
                  alt="Diagram mapping each desktop sidebar item to its mobile home: top bar, bottom tab bar, or More menu"
                  containerClassName="rounded-2xl overflow-hidden"
                />
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.05} className="mt-20">
            <div
              className="relative"
              style={{ width: "100vw", left: "50%", transform: "translateX(-50%)" }}
            >
              <div className="bg-accent/10 py-16 px-6 md:px-10">
                <div className="max-w-3xl mx-auto">
                  <Kicker>The Result</Kicker>
                  <AnnotatedScreen
                    src="/case-studies/rita-mobile/nav-final-screen.png"
                    alt="Final mobile navigation, annotated"
                    annotations={navAnnotations}
                  />
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* ═══ CASE 02: CALENDAR / ACTION HUB ═══ */}
        <div className="mt-20 pt-16 border-t border-border">
          <AnimatedSection>
            <Kicker>{sections.calendarProblem.kicker}</Kicker>
            <SectionHeading>{sections.calendarProblem.heading}</SectionHeading>
            <Body>{sections.calendarProblem.body}</Body>
          </AnimatedSection>

          <AnimatedSection delay={0.05}>
            <div
              className="relative my-8"
              style={{ width: "100vw", left: "50%", transform: "translateX(-50%)" }}
            >
              <div className="max-w-6xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-[11px] tracking-[0.15em] uppercase text-accent font-sans font-semibold mb-3">
                    Schedule View
                  </p>
                  <MagnifierImage
                    src="/case-studies/rita-mobile/calendar-desktop-schedule-full.png"
                    alt="Desktop Schedule View, full page with sidebar"
                    containerClassName="rounded-xl border border-border overflow-hidden"
                  />
                </div>
                <div>
                  <p className="text-[11px] tracking-[0.15em] uppercase text-accent font-sans font-semibold mb-3">
                    List View
                  </p>
                  <MagnifierImage
                    src="/case-studies/rita-mobile/calendar-desktop-list-full.png"
                    alt="Desktop List View, full page with sidebar"
                    containerClassName="rounded-xl border border-border overflow-hidden"
                  />
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1} className="mt-20">
            <DesktopToMobile
              rows={[
                {
                  label: "Schedule View",
                  heading: sections.calendarSchedule.heading,
                  body: sections.calendarSchedule.body,
                  desktopSrc: "/case-studies/rita-mobile/calendar-desktop-schedule.png",
                  desktopAlt: "Desktop Schedule View, a full seven-day calendar grid",
                  desktopCaption:
                    "Desktop: the full week, every item type, all at once, in a seven-day grid.",
                  mobileLabel: "Day View",
                  mobileSrc: "/case-studies/rita-mobile/action-hub-dayview.png",
                  mobileAlt: "Mobile day view, one day at a time",
                  mobileCaption:
                    "Mobile: one day at a time, with a weekday picker to jump or swipe between days.",
                  mobileWidth: 300,
                  mobileRoundedClass: "rounded-b-2xl",
                  extraLabel: "Item Actions",
                  extraSrc: "/case-studies/rita-mobile/calendar-item-popover.png",
                  extraAlt: "Mobile item actions screen",
                  extraCaption: "The anchored popover became its own screen: go to, complete, or reschedule.",
                  extraIsPhone: true,
                  extraWidth: 160,
                  carriedOver: sections.calendarSchedule.carriedOver,
                  pins: [
                    {
                      n: 1,
                      desktopPos: { top: 11, left: 4 },
                      mobilePos: { top: 28, left: 8 },
                      from: sections.calendarSchedule.changed[0].from,
                      to: sections.calendarSchedule.changed[0].to,
                    },
                    {
                      n: 2,
                      desktopPos: { top: 76, left: 5 },
                      extraPos: { top: 8, left: 10 },
                      from: sections.calendarSchedule.changed[1].from,
                      to: sections.calendarSchedule.changed[1].to,
                    },
                    {
                      n: 3,
                      desktopPos: { top: 88, left: 38 },
                      mobilePos: { top: 85, left: 4 },
                      from: sections.calendarSchedule.changed[2].from,
                      to: sections.calendarSchedule.changed[2].to,
                    },
                  ],
                },
                {
                  label: "List View",
                  heading: sections.calendarList.heading,
                  body: sections.calendarList.body,
                  desktopSrc: "/case-studies/rita-mobile/calendar-desktop-list.png",
                  desktopAlt: "Desktop List View, this week's action items with inline detail",
                  desktopCaption:
                    "Desktop: this week's action items only, with full detail and actions inline.",
                  mobileSrc: "/case-studies/rita-mobile/calendar-list-card.png",
                  mobileAlt: "Mobile list view, scannable cards",
                  mobileCaption:
                    "Mobile: scannable cards, title, time, and status only. Tapping opens the full actions.",
                  mobileWidth: 260,
                  carriedOver: sections.calendarList.carriedOver,
                  pins: [
                    {
                      n: 1,
                      desktopPos: { top: 23, left: 90 },
                      mobilePos: { top: 39, left: 65 },
                      from: sections.calendarList.changed[0].from,
                      to: sections.calendarList.changed[0].to,
                    },
                    {
                      n: 2,
                      desktopPos: { top: 21, left: 65 },
                      mobilePos: { top: 50, left: 90 },
                      from: sections.calendarList.changed[1].from,
                      to: sections.calendarList.changed[1].to,
                    },
                    {
                      n: 3,
                      desktopPos: { top: 78, left: 88 },
                      mobilePos: { top: 55, left: 55 },
                      from: sections.calendarList.changed[2].from,
                      to: sections.calendarList.changed[2].to,
                    },
                  ],
                },
              ]}
            />
          </AnimatedSection>

          <AnimatedSection delay={0.05} className="mt-20">
            <div
              className="relative"
              style={{ width: "100vw", left: "50%", transform: "translateX(-50%)" }}
            >
              <div className="bg-accent/10 py-16 px-6 md:px-10">
                <div className="max-w-3xl mx-auto">
                  <Kicker>The Result</Kicker>
                  <AnnotatedScreen
                    src="/case-studies/rita-mobile/action-hub-mobile.png"
                    alt="Final mobile Action Hub, annotated"
                    annotations={calendarAnnotations}
                  />
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* ═══ CASE 03: GROWTH JOURNEY ═══ */}
        <div className="mt-20 pt-16 border-t border-border">
          <AnimatedSection>
            <Kicker>{sections.journeyProblem.kicker}</Kicker>
            <SectionHeading>{sections.journeyProblem.heading}</SectionHeading>
            <Body>{sections.journeyProblem.body}</Body>
          </AnimatedSection>

          <AnimatedSection delay={0.05}>
            <div
              className="relative my-8"
              style={{ width: "100vw", left: "50%", transform: "translateX(-50%)" }}
            >
              <div className="max-w-4xl mx-auto px-6 md:px-10">
                <MagnifierImage
                  src="/case-studies/rita-mobile/growth-journey-desktop-v2.png"
                  alt="Desktop Growth Journey, five pathways side by side with target, pace, and overall progress"
                  containerClassName="rounded-xl border border-border overflow-hidden"
                />
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection className="mt-20">
            <Kicker>{sections.journeyReuse.kicker}</Kicker>
            <SectionHeading>{sections.journeyReuse.heading}</SectionHeading>
            <Body>{sections.journeyReuse.body}</Body>
          </AnimatedSection>

          <AnimatedSection delay={0.05}>
            <div
              className="relative my-8"
              style={{ width: "100vw", left: "50%", transform: "translateX(-50%)" }}
            >
              <div className="max-w-3xl mx-auto px-6 md:px-10">
                <MagnifierImage
                  src="/case-studies/rita-mobile/growth-journey-roadmap-slide.png"
                  alt="Desktop's five pathways side by side, already stacked vertically as numbered badges in the Action Hub rail, both combined into the mobile vertical stepper"
                  containerClassName="rounded-xl border border-border overflow-hidden"
                />
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.05} className="mt-20">
            <DesktopToMobile
              rows={[
                {
                  label: sections.journeyCompare.kicker,
                  heading: sections.journeyCompare.heading,
                  body: sections.journeyCompare.body,
                  desktopSrc: "/case-studies/rita-mobile/growth-journey-desktop-v2.png",
                  desktopAlt: "Desktop Growth Journey, five pathways side by side",
                  desktopCaption: "Desktop: full story, a progress card, pace as a date, five pathways side by side.",
                  mobileSrc: "/case-studies/rita-mobile/growth-journey-final.png",
                  mobileAlt: "Mobile Growth Journey, collapsed story and stacked pathways",
                  mobileCaption: "Mobile: progress bar up top, pace as a word, pathways stacked below.",
                  mobileWidth: 280,
                  mobileRoundedClass: "rounded-2xl",
                  carriedOver: sections.journeyFinal.carriedOver,
                  pins: sections.journeyFinal.changed.map((c, i) => ({
                    n: i + 1,
                    from: c.from,
                    to: c.to,
                    desktopPos: [
                      { top: 24, left: 2 },
                      { top: 17, left: 97 },
                      { top: 12, left: 60 },
                      { top: 73, left: 4 },
                    ][i],
                    mobilePos: [
                      { top: 13, left: 92 },
                      { top: 29, left: 93 },
                      { top: 44, left: 92 },
                      { top: 61, left: 4 },
                    ][i],
                  })),
                },
              ]}
            />
          </AnimatedSection>

          <AnimatedSection delay={0.05} className="mt-20">
            <div
              className="relative"
              style={{ width: "100vw", left: "50%", transform: "translateX(-50%)" }}
            >
              <div className="bg-accent/10 py-16 px-6 md:px-10">
                <div className="max-w-3xl mx-auto">
                  <Kicker>The Result</Kicker>
                  <AnnotatedScreen
                    src="/case-studies/rita-mobile/growth-journey-final.png"
                    alt="Final mobile Growth Journey, annotated"
                    annotations={journeyAnnotations}
                  />
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* ── Key Takeaways ── */}
        <AnimatedSection className="mt-16">
          <div className="my-14 pt-14 border-t border-border">
            <Kicker>{takeaways.kicker}</Kicker>
            <SectionHeading>{takeaways.heading}</SectionHeading>
            <NumberedList items={takeaways.items} />
          </div>
        </AnimatedSection>

      </div>

      {/* ── Next project ── */}
      {next && next.slug !== "rita-mobile" && (
        <div className="border-t border-border">
          <Link href={`/work/${next.slug}`} className="group max-w-6xl mx-auto px-6 md:px-10 py-12 flex items-center justify-between">
            <div>
              <p className="text-[10px] tracking-[0.18em] uppercase text-stone/50 mb-1 font-sans">Next</p>
              <p className="text-lg font-sans font-medium text-ink group-hover:text-accent transition-colors">{next.title}</p>
            </div>
            <ArrowLeft size={20} strokeWidth={1.5} className="rotate-180 text-stone group-hover:text-accent transition-colors shrink-0" />
          </Link>
        </div>
      )}
    </article>
  );
}
