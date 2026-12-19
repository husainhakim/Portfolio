"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Briefcase, Terminal, FolderKanban, Sparkles } from "lucide-react";
import { usePortfolioView } from "@/context/PortfolioViewContext";
import { PROFILE_DATA } from "@/data/profileData";
import { BrandMark } from "@/components/ui/BrandMark";
import styles from "./ViewSelectorScreen.module.css";

export function ViewSelectorScreen() {
  const { selectView } = usePortfolioView();

  return (
    <main className={styles.selectorRoot} aria-label="Choose Portfolio Experience">
      <header className={styles.topBar}>
        <div className={styles.brandCluster}>
          <BrandMark size={20} color="#111111" />
          <span className={styles.brandName}>{PROFILE_DATA.name}</span>
        </div>
        <span className={styles.topBadge}>
          <Sparkles size={12} />
          Dual-Experience Portfolio
        </span>
      </header>

      <section className={styles.centerStage}>
        <div className={styles.headerBlock}>
          <span className={styles.scriptAccent}>Welcome,</span>
          <h1 className={styles.displayTitle}>SELECT YOUR VIEW</h1>
          <p className={styles.subtitle}>
            Explore {PROFILE_DATA.name}&apos;s cybersecurity &amp; backend engineering work in the
            format that fits you best. Switch between modes anytime.
          </p>
        </div>

        <div className={styles.cardsGrid}>
          {/* Option 1: Recruiter View */}
          <button
            type="button"
            onClick={() => selectView("recruiter")}
            className={styles.optionCard}
            aria-label="Launch Recruiter View — clean editorial portfolio for fast scanning"
          >
            <div className={`${styles.windowBar} ${styles.windowBarRecruiter}`}>
              <div className={styles.windowDots} aria-hidden="true">
                <span className={`${styles.dot} ${styles.dotRed}`} />
                <span className={`${styles.dot} ${styles.dotYellow}`} />
                <span className={`${styles.dot} ${styles.dotGreen}`} />
              </div>
              <span className={styles.windowFilename}>recruiter-editorial.view</span>
              <span className={`${styles.pillTag} ${styles.pillTagSky}`}>Fast Scan</span>
            </div>

            <div className={styles.cardBody}>
              <div className={styles.previewFrame}>
                <Image
                  src="/preview-recruiter.jpg"
                  alt="Preview of Recruiter View editorial portfolio"
                  width={640}
                  height={400}
                  priority
                  className={styles.previewImage}
                />
              </div>

              <div className={styles.cardTitleRow}>
                <h2 className={styles.cardTitle}>Recruiter View</h2>
                <Briefcase size={20} strokeWidth={2} />
              </div>

              <p className={styles.cardDesc}>
                A crisp, editorial portfolio designed for hiring managers and recruiters to scan
                production impact, case studies, metrics, skills, and resume in seconds.
              </p>

              <div className={styles.highlightsList}>
                <span className={styles.highlightChip}>Case Studies</span>
                <span className={styles.highlightChip}>Impact Charts</span>
                <span className={styles.highlightChip}>Verified Contracts</span>
                <span className={styles.highlightChip}>1-Click Resume</span>
              </div>

              <span className={`${styles.ctaBtn} ${styles.ctaPrimary}`}>
                Launch Recruiter View
                <ArrowRight size={15} />
              </span>
            </div>
          </button>

          {/* Option 2: Filesystem View */}
          <button
            type="button"
            onClick={() => selectView("filesystem")}
            className={styles.optionCard}
            aria-label="Launch Filesystem View — interactive GUI explorer and CLI terminal"
          >
            <div className={`${styles.windowBar} ${styles.windowBarFilesystem}`}>
              <div className={styles.windowDots} aria-hidden="true">
                <span className={`${styles.dot} ${styles.dotRed}`} />
                <span className={`${styles.dot} ${styles.dotYellow}`} />
                <span className={`${styles.dot} ${styles.dotGreen}`} />
              </div>
              <span className={styles.windowFilename}>husain_os // vfs-shell</span>
              <span className={styles.pillTag}>Interactive OS</span>
            </div>

            <div className={styles.cardBody}>
              <div className={styles.previewFrame}>
                <Image
                  src="/preview-filesystem.jpg"
                  alt="Preview of Filesystem View OS explorer"
                  width={640}
                  height={400}
                  priority
                  className={styles.previewImage}
                />
              </div>

              <div className={styles.cardTitleRow}>
                <h2 className={styles.cardTitle}>Filesystem View</h2>
                <Terminal size={20} strokeWidth={2} />
              </div>

              <p className={styles.cardDesc}>
                The full interactive OS workstation—browse a virtual Linux filesystem with a
                GUI file explorer, live CLI terminal, CTF vault, and unlockable achievements.
              </p>

              <div className={styles.highlightsList}>
                <span className={styles.highlightChip}>GUI Explorer</span>
                <span className={styles.highlightChip}>CLI Terminal</span>
                <span className={styles.highlightChip}>CTF Vault</span>
                <span className={styles.highlightChip}>Achievements</span>
              </div>

              <span className={`${styles.ctaBtn} ${styles.ctaSecondary}`}>
                Launch Filesystem View
                <FolderKanban size={15} />
              </span>
            </div>
          </button>
        </div>
      </section>

      <footer className={styles.footerNote}>
        <span>
          {PROFILE_DATA.location} • {PROFILE_DATA.title}
        </span>
        <span>You can switch between Recruiter View and Filesystem View anytime.</span>
      </footer>
    </main>
  );
}
