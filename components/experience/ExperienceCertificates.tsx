"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView, type Variants } from "framer-motion";
import { FiAward, FiExternalLink, FiShield } from "react-icons/fi";
import { cn } from "@/lib/utils";
import { CERTIFICATE_DATA, type CertificateItem } from "./experienceData";
import { BorderGlow } from "../projects/BorderGlow";

const container: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

const cardVariant: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

function CertificateCard({
  cert,
  index,
}: {
  cert: CertificateItem;
  index: number;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.li
      ref={ref}
      variants={cardVariant}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ delay: index * 0.1 }}
      className="group list-none"
    >
      <BorderGlow
        backgroundColor="#0d0f14"
        borderRadius={20}
        glowColor="240 70 70"
        glowRadius={42}
        glowIntensity={1}
        coneSpread={25}
        fillOpacity={0.35}
        colors={["#6366f1", "#8b5cf6", "#3b82f6"]}
        className="h-full overflow-hidden transition-all duration-300 hover:-translate-y-1.5"
      >
        <article className="flex h-full flex-col overflow-hidden rounded-[20px] bg-[#0d0f14]">
          {/* Certificate thumbnail */}
          <div className="relative h-[330px] w-full overflow-hidden bg-white">
            {cert.image ? (
              <Image
                src={cert.image}
                alt={cert.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain object-center p-3 transition-transform duration-500 group-hover:scale-[1.02]"
                priority={index === 0}
              />
            ) : (
              <div
                className="flex h-full items-center justify-center"
                style={{ background: cert.gradient }}
              >
                <FiAward size={30} className="text-white" aria-hidden="true" />
              </div>
            )}

            <div className="absolute right-4 top-4">
              <span className="rounded-full bg-black/45 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
                {cert.date}
              </span>
            </div>

            <div className="absolute left-4 top-4">
              <span className="rounded-full bg-black/45 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                Certification
              </span>
            </div>
          </div>

          {/* Body */}
          <div className="flex flex-1 flex-col gap-3 p-6">
            <h4 className="font-display text-lg font-bold leading-snug text-neutral-100">
              {cert.title}
            </h4>

            <p className="flex items-center gap-1.5 text-sm text-neutral-400">
              <FiShield
                size={13}
                className="shrink-0 text-neutral-500"
                aria-hidden="true"
              />
              {cert.issuer}
            </p>

            <div className="mt-auto flex items-center gap-3 border-t border-white/8 pt-6">
              <div
                className={cn(
                  "flex h-11 w-11 items-center justify-center rounded-xl",
                  "border border-white/10 bg-white/5 text-neutral-400"
                )}
              >
                <FiAward size={17} aria-hidden="true" />
              </div>

              {cert.verifyUrl && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View credential for ${cert.title}`}
                  className={cn(
                    "ml-auto flex items-center gap-2 rounded-xl px-6 py-3",
                    "bg-white text-sm font-bold text-neutral-900",
                    "transition-all duration-200",
                    "hover:-translate-y-0.5 hover:bg-brand-500 hover:text-white",
                    "hover:shadow-md hover:shadow-brand-500/25"
                  )}
                >
                  <FiExternalLink size={15} aria-hidden="true" />
                  View Credential
                </a>
              )}
            </div>
          </div>
        </article>
      </BorderGlow>
    </motion.li>
  );
}

export function ExperienceCertificates() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref}>
      <motion.ul
        variants={container}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="grid gap-8 sm:grid-cols-2"
        role="list"
      >
        {CERTIFICATE_DATA.map((cert: CertificateItem, i: number) => (
          <CertificateCard key={cert.id} cert={cert} index={i} />
        ))}
      </motion.ul>
    </div>
  );
}