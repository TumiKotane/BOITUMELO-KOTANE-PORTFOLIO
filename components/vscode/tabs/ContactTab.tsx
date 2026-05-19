"use client";

import { contactLinks } from "@/data/contact";
import { HiEnvelope, HiPhone } from "react-icons/hi2";
import { SiGithub } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";
import { IconType } from "react-icons";
import { VscTerminalPowershell, VscChromeMinimize, VscChromeMaximize, VscChromeClose } from "react-icons/vsc";

const iconMap: Record<string, IconType> = {
  email: HiEnvelope,
  phone: HiPhone,
  github: SiGithub,
  linkedin: FaLinkedinIn,
};

const colorMap: Record<string, string> = {
  email: "#ea4335",
  phone: "#25d366",
  github: "#ffffff",
  linkedin: "#0a66c2",
};

export default function ContactTab() {
  return (
    <div className="p-10 overflow-y-auto h-full flex items-center justify-center">
      <div className="max-w-2xl w-full text-center">
        {/* Big heading */}
        <div className="mb-8">
          <p className="text-[14px] text-[#6a6a6a] font-mono mb-2">// contact.css</p>
          <h1 className="text-[2.5rem] font-bold text-[#d4d4d4] font-sans mb-3">
            Let&apos;s Build Something
          </h1>
          <p className="text-[1.2rem] text-[#007acc] font-mono">
            Together<span className="animate-pulse">_</span>
          </p>
        </div>

        {/* Windows-style terminal */}
        <div className="bg-[#0d0d1a] border border-[#2a2a4a] rounded-lg overflow-hidden mb-8 text-left font-mono">
          {/* Windows terminal header */}
          <div className="flex items-center justify-between px-3 py-1.5 bg-[#1a1a2e] border-b border-[#2a2a4a]">
            <div className="flex items-center gap-2">
              <VscTerminalPowershell className="w-4 h-4 text-[#007acc]" />
              <span className="text-[12px] text-[#858585]">PowerShell — boitumelo@portfolio</span>
            </div>
            <div className="flex items-center gap-0.5">
              <button className="w-7 h-6 flex items-center justify-center text-[#858585] hover:bg-white/10 transition-colors">
                <VscChromeMinimize className="w-3 h-3" />
              </button>
              <button className="w-7 h-6 flex items-center justify-center text-[#858585] hover:bg-white/10 transition-colors">
                <VscChromeMaximize className="w-3 h-3" />
              </button>
              <button className="w-7 h-6 flex items-center justify-center text-[#858585] hover:bg-[#e81123] hover:text-white transition-colors">
                <VscChromeClose className="w-3 h-3" />
              </button>
            </div>
          </div>
          {/* Terminal content */}
          <div className="p-5 space-y-1.5 text-[14px]">
            <p className="text-[#858585]">
              <span className="text-[#007acc]">PS C:\portfolio&gt;</span> echo &quot;Available for freelance &amp; full-time opportunities&quot;
            </p>
            <p className="text-[#a0a0a0]">Available for freelance & full-time opportunities</p>
            <p className="text-[#858585]">
              <span className="text-[#007acc]">PS C:\portfolio&gt;</span> $env:RESPONSE_TIME
            </p>
            <p className="text-[#a0a0a0]">Usually within 24 hours</p>
            <p className="text-[#858585]">
              <span className="text-[#007acc]">PS C:\portfolio&gt;</span> $env:LOCATION
            </p>
            <p className="text-[#a0a0a0]">Gauteng, South Africa</p>
            <p className="text-[#858585]">
              <span className="text-[#007acc]">PS C:\portfolio&gt;</span> <span className="animate-pulse">▊</span>
            </p>
          </div>
        </div>

        {/* Contact cards grid */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          {contactLinks.map((link) => {
            const Icon = iconMap[link.icon];
            const color = colorMap[link.icon] || "#007acc";
            return (
              <a
                key={link.type}
                href={link.href}
                target={link.opensInNewTab ? "_blank" : undefined}
                rel={link.opensInNewTab ? "noopener noreferrer" : undefined}
                aria-label={link.label}
                className="group flex flex-col items-center gap-3 p-5 bg-[#0d0d1a]/50 border border-[#2a2a4a] rounded-lg hover:border-[#4a4a6a] hover:bg-[#2a2a4a]/30 transition-all duration-300 hover:scale-[1.02]"
              >
                {Icon && (
                  <Icon
                    className="w-8 h-8 transition-transform duration-300 group-hover:scale-110"
                    style={{ color }}
                  />
                )}
                <span className="text-[14px] text-[#a0a0a0] group-hover:text-[#d4d4d4] font-mono transition-colors">
                  {link.type === "email" && "bkotane@icloud.com"}
                  {link.type === "phone" && "+27 81 528 0418"}
                  {link.type === "github" && "TumiKotane"}
                  {link.type === "linkedin" && "boitumelo-kotane"}
                </span>
                <span className="text-[11px] text-[#6a6a6a] uppercase tracking-wider">
                  {link.type}
                </span>
              </a>
            );
          })}
        </div>

        {/* Footer */}
        <div className="text-[13px] text-[#6a6a6a] font-mono space-y-1">
          <p><span className="text-[#6a9955]">/* Preferred: Email or LinkedIn */</span></p>
          <p><span className="text-[#6a9955]">/* Open to: Remote, Hybrid, On-site (Gauteng) */</span></p>
          <p><span className="text-[#6a9955]">/* Interests: Payments, APIs, Streaming, Marketplaces */</span></p>
        </div>
      </div>
    </div>
  );
}
