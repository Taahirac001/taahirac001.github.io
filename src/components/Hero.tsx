"use client";

import { Mail, FileText, ArrowDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import Link from "next/link";

const socials = [
  { href: "mailto:taahirac001@gmail.com", icon: Mail, label: "Email", isBrand: false },
  {
    href: "https://www.linkedin.com/in/taahira-carter/",
    icon: LinkedinIcon,
    label: "LinkedIn",
    isBrand: true,
  },
  {
    href: "https://github.com/Taahirac001",
    icon: GithubIcon,
    label: "GitHub",
    isBrand: true,
  },
];

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20 relative overflow-hidden">
      {/* Background gradient orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="animate-fade-in">
          <p className="text-emerald-400 font-mono text-sm mb-4 tracking-wider">
            APPLIED AI · PRODUCTION SUPPORT · WORKFLOW ORCHESTRATION
          </p>
        </div>

        <h1
          className="animate-fade-in text-5xl md:text-7xl font-bold mb-6 leading-tight"
        >
          Hello! I&apos;m{" "}
          <span className="gradient-text">Taahira</span>
        </h1>

        <p
          className="animate-fade-in text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-8 leading-relaxed"
        >
          Applied AI systems builder at ConnectiveRx. Production Support
          Engineer since 2019, promoted to Senior Production Support Engineer
          in July 2026. I build AI-assisted internal tools and train teams on
          investigation workflows across the incident lifecycle.
        </p>

        <div
          className="animate-fade-in flex items-center justify-center gap-4 mb-12"
        >
          {socials.map(({ href, icon: Icon, label }) => (
            <Link
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#1f1f1f] bg-[#111] text-zinc-300 hover:text-emerald-400 hover:border-emerald-400/30 transition-all duration-200 text-sm"
              aria-label={label}
            >
              <Icon size={16} />
              <span className="hidden sm:inline">{label}</span>
            </Link>
          ))}
          <Link
            href="/Taahira_Carter_Resume.pdf?v=20261022"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white transition-colors duration-200 text-sm font-medium"
          >
            <FileText size={16} />
            <span>Resume</span>
          </Link>
        </div>

        <div
          className="animate-fade-in flex justify-center"
        >
          <ArrowDown
            size={20}
            className="text-zinc-600 animate-bounce"
          />
        </div>
      </div>
    </section>
  );
}
