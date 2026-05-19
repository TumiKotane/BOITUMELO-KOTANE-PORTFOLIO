"use client";

import { contactLinks } from "@/data/contact";
import AnimationWrapper from "@/components/AnimationWrapper";
import SectionContainer from "@/components/SectionContainer";
import { HiEnvelope, HiPhone } from "react-icons/hi2";
import { SiGithub } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";
import { IconType } from "react-icons";

const contactIconMap: Record<string, IconType> = {
  email: HiEnvelope,
  phone: HiPhone,
  github: SiGithub,
  linkedin: FaLinkedinIn,
};

export default function ContactSection() {
  return (
    <SectionContainer id="contact">
      <AnimationWrapper variant="fade-in">
        <div className="text-center">
          <h2 className="text-heading font-bold text-text-primary mb-10">
            Get In Touch
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-8">
            {contactLinks.map((link) => {
              const Icon = contactIconMap[link.icon];

              return (
                <a
                  key={link.type}
                  href={link.href}
                  aria-label={link.label}
                  {...(link.opensInNewTab && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                  className="flex items-center justify-center min-h-[44px] min-w-[44px] text-text-secondary hover:text-accent hover:scale-[1.15] transition-all duration-300 p-3 rounded-full"
                >
                  {Icon && <Icon className="w-8 h-8" />}
                </a>
              );
            })}
          </div>
        </div>
      </AnimationWrapper>
    </SectionContainer>
  );
}
